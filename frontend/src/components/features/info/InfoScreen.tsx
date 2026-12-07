'use client';

import { motion } from 'framer-motion';
import ShopInfo from '@/components/features/shop/ShopInfo';
import Logo from '@/components/ui/Logo';
import { haptic } from '@/hooks/useTelegram';
import { useT } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';

/** "Ma'lumot" bo'limi: do'kon logotipi va barcha ma'lumotlar */
export default function InfoScreen() {
  const t = useT();
  const config = useShopStore((s) => s.config);
  const setTab = useUiStore((s) => s.setTab);

  return (
    <div className="pb-nav" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
      <h1 className="px-4 text-[26px] font-extrabold tracking-[-0.03em]">{t('info.title')}</h1>

      <section className="mt-4 px-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[28px] bg-night px-5 pb-6 pt-7 text-center text-white"
        >
          <div className="absolute -left-12 -top-16 h-48 w-48 rounded-full bg-brand/50 blur-3xl" />
          <div className="absolute -bottom-20 -right-10 h-44 w-44 rounded-full bg-violet-500/30 blur-3xl" />
          <div className="relative flex flex-col items-center">
            <div className="rounded-[26px] bg-white p-1.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)]">
              <Logo size={112} radius={22} />
            </div>
            <h2 className="mt-4 text-[24px] font-extrabold tracking-[-0.02em]">{config?.shopName ?? 'PowerPlay'}</h2>
            <p className="mt-1 max-w-[260px] text-[13.5px] leading-snug text-white/70">{t('info.tagline')}</p>
          </div>
        </motion.div>
      </section>

      <section className="mt-6 px-4">
        <h2 className="text-[18px] font-extrabold tracking-[-0.02em]">{t('info.about')}</h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink/70">{t('info.aboutText')}</p>
      </section>

      <section className="mt-5 px-4">
        <ShopInfo />
      </section>

      {config && config.categories.length > 0 && (
        <section className="mt-6 px-4">
          <h2 className="text-[18px] font-extrabold tracking-[-0.02em]">{t('info.categories')}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {config.categories.map((c) => (
              <button
                key={c}
                onClick={() => {
                  haptic.light();
                  setTab('catalog', c);
                }}
                className="h-9 rounded-full bg-soft px-4 text-[13.5px] font-semibold text-ink/80 active:scale-[0.97]"
              >
                {c}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
