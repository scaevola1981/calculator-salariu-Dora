import { Capacitor, registerPlugin } from '@capacitor/core';

/**
 * Firebase Firestore configuration for device-locked activation codes.
 * Fill in projectId and apiKey from Firebase Console -> Project Settings -> Web App.
 */
export const FIREBASE_CONFIG = {
  projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID || '').trim(),
  apiKey: (import.meta.env.VITE_FIREBASE_API_KEY || '').trim(),
};

const STORAGE_LICENSE_KEY = 'dora_license_activation';
const STORAGE_WEB_DEVICE_KEY = 'dora_web_device_id';
const STORAGE_HEARTBEAT_TS_KEY = 'dora_last_heartbeat_ts';
const STORAGE_HEARTBEAT_VER_KEY = 'dora_last_heartbeat_ver';
const HEARTBEAT_COOLDOWN_MS = 15 * 60 * 1000; // max once every 15 minutes

function formatReadableDateTime(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const mins = pad(date.getMinutes());
  return `${day}.${month}.${year} ${hours}:${mins}`;
}

interface DeviceIdNativePlugin {
  getDeviceId(): Promise<{ deviceId: string }>;
}

const DeviceIdNative = registerPlugin<DeviceIdNativePlugin>('DeviceId');

export interface StoredActivation {
  code: string;
  deviceId: string;
  activatedAt: string;
  ownerLabel?: string;
}

export type ActivationResult =
  | { ok: true; ownerLabel?: string }
  | { ok: false; reason: 'invalid' | 'used_on_another_device' | 'revoked' | 'network' | 'unconfigured' };

export function isActivationConfigured(): boolean {
  return Boolean(FIREBASE_CONFIG.projectId.trim() && FIREBASE_CONFIG.apiKey.trim());
}

export async function getUniqueDeviceId(): Promise<string> {
  if (Capacitor.isNativePlatform()) {
    try {
      const res = await DeviceIdNative.getDeviceId();
      if (res?.deviceId) {
        return res.deviceId;
      }
    } catch {
      // Fallback if running on older APK without DeviceIdPlugin
    }
  }

  try {
    let existing = localStorage.getItem(STORAGE_WEB_DEVICE_KEY);
    if (!existing) {
      const rand =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
          : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
      existing = `web_${rand}`;
      localStorage.setItem(STORAGE_WEB_DEVICE_KEY, existing);
    }
    return existing;
  } catch {
    return 'web_fallback_device';
  }
}

export function loadStoredActivation(): StoredActivation | null {
  try {
    const raw = localStorage.getItem(STORAGE_LICENSE_KEY);
    if (!raw) return null;
    const parsed: StoredActivation = JSON.parse(raw);
    if (parsed && parsed.code && parsed.deviceId) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function saveStoredActivation(data: StoredActivation): void {
  try {
    localStorage.setItem(STORAGE_LICENSE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function clearStoredActivation(): void {
  try {
    localStorage.removeItem(STORAGE_LICENSE_KEY);
  } catch {
    // ignore
  }
}

/**
 * Verifies the activation code against Firebase Firestore and locks it permanently
 * to this phone's unique deviceId.
 */
export async function activateWithCode(rawCode: string): Promise<ActivationResult> {
  if (!isActivationConfigured()) {
    return { ok: false, reason: 'unconfigured' };
  }

  const cleanCode = rawCode.trim().toUpperCase();
  if (!cleanCode || cleanCode.length < 4) {
    return { ok: false, reason: 'invalid' };
  }

  const deviceId = await getUniqueDeviceId();
  const baseUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    FIREBASE_CONFIG.projectId.trim()
  )}/databases/(default)/documents/activation_codes/${encodeURIComponent(cleanCode)}`;
  const keyParam = `key=${encodeURIComponent(FIREBASE_CONFIG.apiKey.trim())}`;

  try {
    // 1. Fetch exact code document (Firestore rules disallow listing collection)
    const getRes = await fetch(`${baseUrl}?${keyParam}`, {
      method: 'GET',
      cache: 'no-store',
    });

    if (getRes.status === 404) {
      return { ok: false, reason: 'invalid' };
    }
    if (!getRes.ok) {
      return { ok: false, reason: 'network' };
    }

    const doc = await getRes.json();
    const fields = doc?.fields || {};
    const isActive = fields.isActive?.booleanValue === true;
    const existingDeviceId = (fields.deviceId?.stringValue || '').trim();
    const ownerLabel = fields.ownerLabel?.stringValue || '';

    if (!isActive) {
      return { ok: false, reason: 'revoked' };
    }

    // Already locked to THIS exact phone -> allow seamless re-activation
    if (existingDeviceId && existingDeviceId === deviceId) {
      saveStoredActivation({
        code: cleanCode,
        deviceId,
        activatedAt: fields.activatedAt?.stringValue || formatReadableDateTime(new Date()),
        ownerLabel,
      });
      return { ok: true, ownerLabel };
    }

    // Locked to a DIFFERENT phone -> block!
    if (existingDeviceId && existingDeviceId !== deviceId) {
      return { ok: false, reason: 'used_on_another_device' };
    }

    // 2. Unclaimed code -> atomically lock to this deviceId (enforced by Firestore Security Rules)
    const nowFormatted = formatReadableDateTime(new Date());
    const patchUrl = `${baseUrl}?updateMask.fieldPaths=deviceId&updateMask.fieldPaths=activatedAt&${keyParam}`;
    const patchRes = await fetch(patchUrl, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          deviceId: { stringValue: deviceId },
          activatedAt: { stringValue: nowFormatted },
        },
      }),
    });

    if (patchRes.status === 403 || patchRes.status === 409) {
      return { ok: false, reason: 'used_on_another_device' };
    }
    if (!patchRes.ok) {
      return { ok: false, reason: 'network' };
    }

    saveStoredActivation({
      code: cleanCode,
      deviceId,
      activatedAt: nowFormatted,
      ownerLabel,
    });
    return { ok: true, ownerLabel };
  } catch {
    return { ok: false, reason: 'network' };
  }
}

/**
 * Quietly updates lastSeenAt, appVersion, and language in Firestore when online.
 * Completely non-blocking and silent on network errors (app stays 100% offline-safe).
 */
export async function sendActivationHeartbeat(
  appVersion: string,
  language: 'ro' | 'en' | 'fil',
  force = false
): Promise<void> {
  if (!isActivationConfigured()) return;
  const stored = loadStoredActivation();
  if (!stored || !stored.code) return;

  try {
    const now = Date.now();
    const lastVer = localStorage.getItem(STORAGE_HEARTBEAT_VER_KEY) || '';
    if (!force && lastVer === appVersion) {
      const lastTs = Number(localStorage.getItem(STORAGE_HEARTBEAT_TS_KEY) || '0');
      if (now - lastTs < HEARTBEAT_COOLDOWN_MS) {
        return;
      }
    }

    const baseUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      FIREBASE_CONFIG.projectId.trim()
    )}/databases/(default)/documents/activation_codes/${encodeURIComponent(stored.code)}`;
    const patchUrl =
      `${baseUrl}?updateMask.fieldPaths=lastSeenAt&updateMask.fieldPaths=appVersion&updateMask.fieldPaths=language` +
      `&key=${encodeURIComponent(FIREBASE_CONFIG.apiKey.trim())}`;

    const res = await fetch(patchUrl, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          lastSeenAt: { stringValue: formatReadableDateTime(new Date(now)) },
          appVersion: { stringValue: appVersion.slice(0, 32) },
          language: { stringValue: language },
        },
      }),
    });

    if (res.ok) {
      localStorage.setItem(STORAGE_HEARTBEAT_TS_KEY, String(now));
      localStorage.setItem(STORAGE_HEARTBEAT_VER_KEY, appVersion);
    }
  } catch {
    // Offline or blocked -> ignore silently
  }
}
