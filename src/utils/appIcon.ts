import { Capacitor, registerPlugin } from '@capacitor/core';
import { Language } from './i18n';

interface AppIconPlugin {
  setIcon(options: { icon: Language }): Promise<void>;
}

const AppIcon = registerPlugin<AppIconPlugin>('AppIcon');

export function getLogoSrc(lang: Language): string {
  if (lang === 'en') return './logo-en.png';
  if (lang === 'fil') return './logo-fil.png';
  return './logo.png';
}

export function updateWebIconAndLang(lang: Language): void {
  try {
    document.documentElement.lang = lang;
    const src = getLogoSrc(lang);

    const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (iconLink) {
      iconLink.href = src;
    }
    const appleLink = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]');
    if (appleLink) {
      appleLink.href = src;
    }
  } catch {
    // ignore
  }
}

export async function setNativeAppIcon(lang: Language): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await AppIcon.setIcon({ icon: lang });
  } catch {
    // Safely ignored if running on an older native APK without AppIconPlugin
  }
}
