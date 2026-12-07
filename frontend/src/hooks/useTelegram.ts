'use client';

import { useContext, useEffect } from 'react';
import { TelegramContext } from '@/providers/TelegramProvider';
import type { TelegramWebApp } from '@/lib/types';
import { tr } from '@/store/langStore';

/** window.Telegram.WebApp — faqat brauzerda */
export const getWebApp = (): TelegramWebApp | null => (typeof window === 'undefined' ? null : (window.Telegram?.WebApp ?? null));

const supports = (version: string): boolean => Boolean(getWebApp()?.isVersionAtLeast?.(version));
const isInsideTelegram = (): boolean => Boolean(getWebApp()?.initData);

export function useTelegram() {
  const ctx = useContext(TelegramContext);
  if (!ctx) throw new Error('useTelegram faqat TelegramProvider ichida ishlatiladi');
  return ctx;
}

export const haptic = {
  light: () => supports('6.1') && getWebApp()!.HapticFeedback.impactOccurred('light'),
  medium: () => supports('6.1') && getWebApp()!.HapticFeedback.impactOccurred('medium'),
  select: () => supports('6.1') && getWebApp()!.HapticFeedback.selectionChanged(),
  success: () => supports('6.1') && getWebApp()!.HapticFeedback.notificationOccurred('success'),
  error: () => supports('6.1') && getWebApp()!.HapticFeedback.notificationOccurred('error'),
};

export function closeApp() {
  if (isInsideTelegram()) getWebApp()!.close();
}

export function openLink(url: string) {
  if (isInsideTelegram() && /^https?:/i.test(url)) getWebApp()!.openLink(url);
  else window.open(url, '_blank', 'noopener');
}

/** Tasdiqlash oynasi: Telegram'da — native, brauzerda — window.confirm */
export function confirmDialog(message: string): Promise<boolean> {
  return new Promise((resolve) => {
    const webApp = getWebApp();
    if (webApp && isInsideTelegram() && supports('6.2')) return webApp.showConfirm(message, resolve);
    resolve(window.confirm(message));
  });
}

/** Telegram'ning tepadagi "Orqaga" tugmasi. `onBack` null bo'lsa — tugma yashiriladi. */
export function useBackButton(onBack: (() => void) | null) {
  useEffect(() => {
    const webApp = getWebApp();
    if (!webApp || !supports('6.1') || !onBack) return undefined;
    const bb = webApp.BackButton;
    bb.onClick(onBack);
    bb.show();
    return () => {
      bb.offClick(onBack);
      bb.hide();
    };
  }, [onBack]);
}

/** Telegram raqamini so'rash. Raqam qaytsa — raqam, bot orqali yuborilgan bo'lsa — 'shared'. */
export function requestPhone(): Promise<string | null> {
  return new Promise((resolve) => {
    const webApp = getWebApp();
    if (!webApp || !supports('6.9')) return resolve(null);
    webApp.requestContact((ok, res) => {
      if (!ok) return resolve(null);
      resolve(res?.responseUnsafe?.contact?.phone_number ?? 'shared');
    });
  });
}

export function getLocation(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    const browserFallback = () => {
      if (!navigator.geolocation) return reject(new Error(tr('loc.err.unsupported')));
      navigator.geolocation.getCurrentPosition(
        (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
        () => reject(new Error(tr('loc.err.denied'))),
        { enableHighAccuracy: true, timeout: 12000 },
      );
    };

    const lm = getWebApp()?.LocationManager;
    if (!lm || !supports('8.0')) return browserFallback();

    lm.init(() => {
      if (!lm.isLocationAvailable) return browserFallback();
      lm.getLocation((loc) => {
        if (loc) return resolve({ lat: loc.latitude, lng: loc.longitude });
        if (lm.isAccessRequested && !lm.isAccessGranted) {
          reject(new Error(tr('loc.err.settings')));
          lm.openSettings?.();
        } else {
          reject(new Error(tr('loc.err.failed')));
        }
      });
    });
  });
}

export function cloudGet(key: string): Promise<string | null> {
  return new Promise((resolve) => {
    const webApp = getWebApp();
    if (!webApp || !supports('6.9')) return resolve(null);
    const timer = setTimeout(() => resolve(null), 800);
    webApp.CloudStorage.getItem(key, (err, value) => {
      clearTimeout(timer);
      resolve(err ? null : value || null);
    });
  });
}

export function cloudSet(key: string, value: string) {
  if (supports('6.9')) getWebApp()!.CloudStorage.setItem(key, value);
}
