'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, PackageSearch, Search, X } from 'lucide-react';
import ProductCard, { ProductCardSkeleton } from '@/components/features/product/ProductCard';
import { groupBy, matchesQuery, sortForShelf, type Group } from '@/lib/catalog';
import { categoryLabel } from '@/lib/i18n';
import { useLang, useT } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';

/** Katalog: kategoriyalar → brendlar → mahsulotlar (ranglar mahsulot oynasida tanlanadi) */
export default function CatalogScreen() {
  const t = useT();
  const lang = useLang();
  const products = useShopStore((s) => s.products);
  const loading = useShopStore((s) => s.loading);
  const error = useShopStore((s) => s.error);
  const reload = useShopStore((s) => s.load);
  const category = useUiStore((s) => s.catalogCategory);
  const brand = useUiStore((s) => s.catalogBrand);
  const openCategory = useUiStore((s) => s.openCategory);
  const openBrand = useUiStore((s) => s.openBrand);
  const catalogBack = useUiStore((s) => s.catalogBack);
  const [query, setQuery] = useState('');

  const inCategory = useMemo(() => (category ? products.filter((p) => p.category === category) : products), [products, category]);
  const shelf = useMemo(() => (brand ? inCategory.filter((p) => p.brand === brand) : inCategory), [inCategory, brand]);
  const categories = useMemo(() => groupBy(products, 'category'), [products]);
  const brands = useMemo(() => groupBy(inCategory, 'brand'), [inCategory]);

  const q = query.trim().toLowerCase();
  // Qidiruv butun katalog bo'yicha: Philips ichida turib ham Sony'ni topish mumkin
  const results = useMemo(() => (q ? sortForShelf(products.filter((p) => matchesQuery(p, q))) : null), [products, q]);

  const level = results ? 'search' : brand ? 'products' : category ? 'brands' : 'categories';
  const title = brand ?? (category ? categoryLabel(category, lang) : t('catalog.title'));
  const subtitle =
    level === 'products'
      ? categoryLabel(category ?? '', lang)
      : level === 'brands'
        ? t('catalog.chooseBrand')
        : null;
  const count = level === 'categories' ? products.length : (results ?? shelf).length;

  const goBack = () => {
    setQuery('');
    catalogBack();
  };

  return (
    <div className="pb-nav">
      <div className="sticky top-0 z-30 bg-white/90 pb-3 backdrop-blur-xl" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
        <div className="flex items-center gap-2 px-4">
          {category && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={goBack}
              className="-ml-1 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-soft text-ink"
              aria-label={t('catalog.back')}
            >
              <ChevronLeft size={22} strokeWidth={2.4} />
            </motion.button>
          )}
          <div className="min-w-0 flex-1">
            <h1
              className={`line-clamp-2 font-extrabold leading-tight tracking-[-0.03em] ${title.length > 16 ? 'text-[21px]' : 'text-[26px]'}`}
            >
              {title}
            </h1>
            {subtitle && <p className="truncate text-[13px] font-medium text-muted">{subtitle}</p>}
          </div>
          {!loading && <span className="shrink-0 self-end pb-1 text-[13px] font-medium text-muted">{t('common.items', { n: count })}</span>}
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
      </div>

      {error && (
        <div className="mx-4 mt-6 rounded-2xl bg-rose-50 p-5 text-center">
          <p className="text-[14px] font-medium text-rose-600">{error}</p>
          <button onClick={reload} className="mt-3 rounded-full bg-ink px-5 py-2 text-[13px] font-semibold text-white">
            {t('catalog.retry')}
          </button>
        </div>
      )}

      {loading ? (
        <div className="mt-1 grid grid-cols-2 gap-3 px-4">
          {[0, 1, 2, 3].map((i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${level}|${category}|${brand}`}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.18 }}
          >
            {level === 'categories' && (
              <div className="mt-1 grid grid-cols-2 gap-3 px-4">
                {categories.map((g) => (
                  <GroupTile
                    key={g.name}
                    group={g}
                    title={categoryLabel(g.name, lang)}
                    meta={[t('common.items', { n: g.count }), t('catalog.brands', { n: g.brands })]}
                    onClick={() => openCategory(g.name)}
                  />
                ))}
              </div>
            )}

            {level === 'brands' && (
              <div className="mt-1 grid grid-cols-2 gap-3 px-4">
                {brands.map((g) => (
                  <GroupTile key={g.name} group={g} title={g.name} meta={[t('common.items', { n: g.count })]} onClick={() => openBrand(g.name)} />
                ))}
              </div>
            )}

            {(level === 'products' || level === 'search') && (
              <>
                {level === 'search' && <p className="px-4 pb-2 text-[13px] font-semibold text-muted">{t('catalog.results')}</p>}
                <div className="mt-1 grid grid-cols-2 gap-3 px-4">
                  {(results ?? sortForShelf(shelf)).map((p) => (
                    <ProductCard key={p.id} product={p} label={brand && !results ? 'category' : 'brand'} />
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      {!loading && !error && (results ?? shelf).length === 0 && (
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

interface GroupTileProps {
  group: Group;
  title: string;
  meta: string[];
  onClick: () => void;
}

function GroupTile({ group, title, meta, onClick }: GroupTileProps) {
  const lang = useLang();
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="flex flex-col rounded-[22px] bg-soft p-2 text-left"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-white">
        <img src={group.image} alt="" loading="lazy" className="h-full w-full object-contain p-2" />
      </div>
      <div className="flex w-full items-center gap-1 px-1 pb-1 pt-2.5">
        <div className="min-w-0 flex-1">
          <p lang={lang} className="line-clamp-2 hyphens-auto text-[14px] font-bold leading-tight tracking-[-0.02em]">
            {title}
          </p>
          {meta.map((m) => (
            <p key={m} className="mt-0.5 truncate text-[12px] font-medium text-muted">
              {m}
            </p>
          ))}
        </div>
        <ChevronRight size={18} className="shrink-0 text-muted" />
      </div>
    </motion.button>
  );
}
