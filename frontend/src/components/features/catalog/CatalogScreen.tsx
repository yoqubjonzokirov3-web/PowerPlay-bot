'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PackageSearch, Search, X } from 'lucide-react';
import ProductCard, { ProductCardSkeleton } from '@/components/features/product/ProductCard';
import { haptic } from '@/hooks/useTelegram';
import { useT } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';

const BUILT_IN = ['all', 'bestseller', 'premium'];

export default function CatalogScreen() {
  const t = useT();
  const products = useShopStore((s) => s.products);
  const config = useShopStore((s) => s.config);
  const loading = useShopStore((s) => s.loading);
  const error = useShopStore((s) => s.error);
  const reload = useShopStore((s) => s.load);
  const catalogFilter = useUiStore((s) => s.catalogFilter);
  const setCatalogFilter = useUiStore((s) => s.setCatalogFilter);
  const [query, setQuery] = useState('');

  const filters = useMemo(
    () => [
      { id: 'all', label: t('common.all') },
      { id: 'bestseller', label: t('catalog.bestseller') },
      { id: 'premium', label: '💎 Premium' },
      ...(config?.categories ?? []).map((c) => ({ id: c, label: c })),
    ],
    [config, t],
  );

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (catalogFilter === 'bestseller' && !p.bestseller) return false;
      if (catalogFilter === 'premium' && !p.premium) return false;
      if (!BUILT_IN.includes(catalogFilter) && p.category !== catalogFilter) return false;
      if (q && !`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, catalogFilter, query]);

  return (
    <div className="pb-nav">
      <div className="sticky top-0 z-30 bg-white/90 pb-3 backdrop-blur-xl" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
        <div className="flex items-baseline justify-between px-4">
          <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">{t('catalog.title')}</h1>
          {!loading && <span className="text-[13px] font-medium text-muted">{t('common.items', { n: list.length })}</span>}
        </div>

        <div className="mt-3 px-4">
          <label className="flex h-12 items-center gap-2.5 rounded-2xl bg-soft px-4">
            <Search size={18} className="text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('catalog.search')}
              className="h-full flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="grid h-6 w-6 place-items-center rounded-full bg-muted/30 text-white"
                aria-label={t('catalog.clear')}
              >
                <X size={14} strokeWidth={3} />
              </button>
            )}
          </label>
        </div>

        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-4">
          {filters.map((f) => {
            const active = catalogFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => {
                  haptic.select();
                  setCatalogFilter(f.id);
                }}
                className={`relative h-9 shrink-0 rounded-full px-4 text-[13.5px] font-semibold transition-colors ${
                  active ? 'text-white' : 'bg-soft text-ink/75'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="chip"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="mx-4 mt-6 rounded-2xl bg-rose-50 p-5 text-center">
          <p className="text-[14px] font-medium text-rose-600">{error}</p>
          <button onClick={reload} className="mt-3 rounded-full bg-ink px-5 py-2 text-[13px] font-semibold text-white">
            {t('catalog.retry')}
          </button>
        </div>
      )}

      <div className="mt-1 grid grid-cols-2 gap-3 px-4">
        {loading ? (
          [0, 1, 2, 3].map((i) => <ProductCardSkeleton key={i} />)
        ) : (
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </AnimatePresence>
        )}
      </div>

      {!loading && !error && list.length === 0 && (
        <div className="mt-14 flex flex-col items-center px-8 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-3xl bg-soft text-muted">
            <PackageSearch size={28} />
          </div>
          <p className="mt-4 text-[16px] font-bold">{t('catalog.empty.title')}</p>
          <p className="mt-1 text-[14px] text-muted">{t('catalog.empty.text')}</p>
        </div>
      )}
    </div>
  );
}
