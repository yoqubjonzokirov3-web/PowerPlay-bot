'use client';

import { motion } from 'framer-motion';
import { haptic } from '@/hooks/useTelegram';
import { LANGS } from '@/lib/i18n';
import { useLang, useLangStore, useT } from '@/store/langStore';

/** O'zbek / rus tilini almashtirish */
export default function LangSwitch() {
  const t = useT();
  const lang = useLang();
  const setLang = useLangStore((s) => s.setLang);

  return (
    <div role="radiogroup" aria-label={t('common.lang')} className="flex h-10 shrink-0 items-center rounded-full bg-soft p-1">
      {LANGS.map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            role="radio"
            aria-checked={active}
            onClick={() => {
              if (active) return;
              haptic.select();
              setLang(l);
            }}
            className={`relative h-8 w-11 rounded-full text-[12.5px] font-bold uppercase tracking-wide transition-colors ${
              active ? 'text-white' : 'text-ink/55'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                transition={{ type: 'spring', stiffness: 520, damping: 36 }}
                className="absolute inset-0 rounded-full bg-ink shadow-sm"
              />
            )}
            <span className="relative">{l}</span>
          </button>
        );
      })}
    </div>
  );
}
