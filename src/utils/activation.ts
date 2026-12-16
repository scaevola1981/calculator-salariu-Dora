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
        activatedAt: fields.activatedAt?.stringValue || new Date().toISOString(),
        ownerLabel,
      });
      return { ok: true, ownerLabel };
    }

    // Locked to a DIFFERENT phone -> block!
    if (existingDeviceId && existingDeviceId !== deviceId) {
      return { ok: false, reason: 'used_on_another_device' };
    }

    // 2. Unclaimed code -> atomically lock to this deviceId (enforced by Firestore Security Rules)
    const nowIso = new Date().toISOString();
    const patchUrl = `${baseUrl}?updateMask.fieldPaths=deviceId&updateMask.fieldPaths=activatedAt&${keyParam}`;
    const patchRes = await fetch(patchUrl, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          deviceId: { stringValue: deviceId },
          activatedAt: { stringValue: nowIso },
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
      activatedAt: nowIso,
      ownerLabel,
    });
    return { ok: true, ownerLabel };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
