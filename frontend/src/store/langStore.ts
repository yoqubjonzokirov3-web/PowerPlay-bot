import { useCallback } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { detectLang, translate, type Lang, type TKey } from '@/lib/i18n';

interface LangState {
  /** Foydalanuvchi tanlagan til. null — hali tanlamagan: Telegram tili bo'yicha aniqlanadi */
  lang: Lang | null;
  setLang: (lang: Lang) => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: null,
      setLang: (lang) => set({ lang }),
    }),
    {
      name: 'pp-lang',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

const telegramLang = (): Lang =>
  detectLang(typeof window === 'undefined' ? null : window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code);

/** Joriy til (hook bo'lmagan joylar uchun: store, API, toast) */
export const currentLang = (): Lang => useLangStore.getState().lang ?? telegramLang();

/** Hook bo'lmagan joylar uchun tarjima */
export const tr = (key: TKey, vars?: Record<string, string | number>): string => translate(currentLang(), key, vars);

export function useLang(): Lang {
  const lang = useLangStore((s) => s.lang);
  return lang ?? telegramLang();
}

/** Komponentlar uchun tarjima: til almashganda qayta chiziladi */
export function useT() {
  const lang = useLang();
  return useCallback((key: TKey, vars?: Record<string, string | number>) => translate(lang, key, vars), [lang]);
}
