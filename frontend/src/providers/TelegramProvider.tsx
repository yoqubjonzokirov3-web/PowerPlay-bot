'use client';

import { createContext, useEffect, useState, type ReactNode } from 'react';
import Splash from '@/components/layout/Splash';
import type { TelegramUser, TelegramWebApp } from '@/lib/types';

export interface TelegramContextValue {
  webApp: TelegramWebApp | null;
  user: TelegramUser | null;
  /** Mini App haqiqatan Telegram ichida ochilganmi (initData bor) */
  isTelegram: boolean;
}

export const TelegramContext = createContext<TelegramContextValue | null>(null);

const supports = (webApp: TelegramWebApp, version: string) => Boolean(webApp.isVersionAtLeast?.(version));

function setup(webApp: TelegramWebApp) {
  try {
    webApp.ready();
    webApp.expand();
    if (supports(webApp, '6.1')) {
      webApp.setHeaderColor('#ffffff');
      webApp.setBackgroundColor('#ffffff');
    }
    if (supports(webApp, '7.10')) webApp.setBottomBarColor('#ffffff');
    if (supports(webApp, '7.7')) webApp.disableVerticalSwipes();
  } catch {
    /* eski Telegram versiyalari */
  }
}

/** Telegram WebApp SDK yuklanganini tekshiradi va Mini App'ni tayyorlaydi. Tayyor bo'lguncha splash ko'rsatadi. */
export default function TelegramProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<TelegramContextValue | null>(null);

  useEffect(() => {
    const webApp = window.Telegram?.WebApp ?? null;
    if (webApp) setup(webApp);
    setValue({
      webApp,
      user: webApp?.initDataUnsafe?.user ?? null,
      isTelegram: Boolean(webApp?.initData),
    });
  }, []);

  if (!value) return <Splash />;
  return <TelegramContext.Provider value={value}>{children}</TelegramContext.Provider>;
}
