'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import ProductCard, { ProductCardSkeleton } from '@/components/features/product/ProductCard';
import StoriesRow from '@/components/features/stories/StoriesRow';
import Logo from '@/components/ui/Logo';
import { groupBy } from '@/lib/catalog';
import { categoryLabel } from '@/lib/i18n';
import { useLang, useT } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';

const HERO_IMG = 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=900&q=80&auto=format&fit=crop';

export default function HomeScreen() {
  const t = useT();
  const lang = useLang();
  const products = useShopStore((s) => s.products);
  const loading = useShopStore((s) => s.loading);
  const shopName = useShopStore((s) => s.config?.shopName) ?? 'PowerPlay';
  const setTab = useUiStore((s) => s.setTab);

  const popular = [...products].sort((a, b) => Number(b.bestseller) - Number(a.bestseller)).slice(0, 8);
  const categories = useMemo(() => groupBy(products, 'category'), [products]);

  return (
    <div className="pb-nav">
      <Header />

      <section className="mt-4 px-4">
        <StoriesRow />
      </section>

      <section className="mt-4 px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-[242px] overflow-hidden rounded-[28px] bg-night"
        >
          <img src={HERO_IMG} alt="" className="absolute inset-y-0 right-0 h-full w-[68%] object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-transparent" />
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand/45 blur-3xl" />
          <div className="absolute -bottom-20 right-4 h-44 w-44 rounded-full bg-violet-500/30 blur-3xl" />

          <div className="relative flex h-full flex-col justify-between p-5">
            <div className="flex items-center gap-2">
              <Logo size={44} radius={22} className="bg-white p-1 shadow-[0_6px_16px_-6px_rgba(0,0,0,0.6)]" />
              <span className="text-[16px] font-extrabold tracking-[-0.02em] text-white">{shopName}</span>
            </div>
            <div>
              <h2 className="max-w-[240px] text-[26px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                {t('home.hero.title')}
              </h2>
              <p className="mt-1.5 text-[13px] text-white/70">{t('home.hero.sub')}</p>
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setTab('catalog', null)}
                className="mt-4 flex h-11 items-center gap-2 rounded-full bg-white pl-5 pr-2 text-[14px] font-semibold text-ink"
              >
                {t('home.hero.cta')}
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white">
                  <ArrowRight size={16} strokeWidth={2.5} />
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {categories.length > 0 && (
        <section className="mt-7">
          <div className="flex items-center justify-between px-4">
            <h2 className="text-[19px] font-extrabold tracking-[-0.02em]">{t('home.categories')}</h2>
            <button onClick={() => setTab('catalog', null)} className="flex items-center text-[13px] font-semibold text-brand">
              {t('common.all')} <ChevronRight size={16} />
            </button>
          </div>
          <div className="no-scrollbar mt-3 flex gap-1 overflow-x-auto px-3 pb-1">
            {categories.map((c) => (
              <motion.button
                key={c.name}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTab('catalog', c.name)}
                className="flex w-[96px] shrink-0 flex-col items-center gap-1.5"
              >
                <span className="grid h-[76px] w-[76px] place-items-center overflow-hidden rounded-[22px] bg-soft p-2">
                  <img src={c.image} alt="" loading="lazy" className="h-full w-full rounded-[14px] bg-white object-contain p-1" />
                </span>
                <span
                  lang={lang}
                  className="line-clamp-2 w-full hyphens-auto text-center text-[11px] font-semibold leading-tight tracking-[-0.02em] text-ink/80 [overflow-wrap:anywhere]"
                >
                  {categoryLabel(c.name, lang)}
                </span>
              </motion.button>
            ))}
          </div>
        </section>
      )}

      <section className="mt-7">
        <div className="flex items-center justify-between px-4">
          <h2 className="text-[19px] font-extrabold tracking-[-0.02em]">{t('home.popular')}</h2>
          <button onClick={() => setTab('catalog', null)} className="flex items-center text-[13px] font-semibold text-brand">
            {t('common.all')} <ChevronRight size={16} />
          </button>
        </div>
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-4 pb-2">
          {loading
            ? [0, 1, 2].map((i) => <ProductCardSkeleton key={i} compact />)
            : popular.map((p) => <ProductCard key={p.id} product={p} compact />)}
        </div>
      </section>
    </div>
  );
}
