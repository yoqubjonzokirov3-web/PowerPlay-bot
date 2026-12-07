'use client';

import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { hasPriceRange } from '@/lib/catalog';
import { categoryLabel } from '@/lib/i18n';
import type { Product } from '@/lib/types';
import { money } from '@/lib/utils';
import { useLang, useT } from '@/store/langStore';
import { useUiStore } from '@/store/uiStore';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  /** Ustidagi kichik yozuv: brend (standart) yoki kategoriya */
  label?: 'brand' | 'category';
}

const MAX_DOTS = 5;

export default function ProductCard({ product, compact = false, label = 'brand' }: ProductCardProps) {
  const t = useT();
  const lang = useLang();
  const openProduct = useUiStore((s) => s.openProduct);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const { colors } = product;

  const quickAdd = (e: MouseEvent) => {
    e.stopPropagation();
    // Bir nechta rang bo'lsa — avval rangni tanlash kerak
    if (colors.length > 1) return openProduct(product);
    addToCart(product.id, 1, colors[0]?.name ?? null);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

  const price = money(product.price);
  const caption = label === 'category' || !product.brand ? categoryLabel(product.category, lang) : product.brand;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => openProduct(product)}
      className={`relative flex flex-col rounded-[22px] bg-soft p-2 ${compact ? 'w-[158px] shrink-0' : ''}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-[16px] bg-white">
        <img src={product.imageUrl} alt={product.name} loading="lazy" className="h-full w-full object-contain" />
        {product.bestseller && (
          <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-[3px] text-[10px] font-semibold text-ink shadow-sm backdrop-blur">
            {t('product.hit')}
          </span>
        )}
        {product.premium && (
          <span className="absolute right-2 top-2 rounded-full bg-night/80 px-2 py-[3px] text-[10px] font-semibold text-white backdrop-blur">
            Premium
          </span>
        )}
        {colors.length > 1 && (
          <div className="absolute bottom-2 left-2 flex items-center gap-[3px] rounded-full bg-white/90 px-1.5 py-1 shadow-sm backdrop-blur">
            {colors.slice(0, MAX_DOTS).map((c) => (
              <span key={c.name} className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />
            ))}
            {colors.length > MAX_DOTS && <span className="pl-0.5 text-[9.5px] font-bold text-ink/60">+{colors.length - MAX_DOTS}</span>}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pb-0.5 pt-2.5">
        <p className="truncate text-[11px] font-medium text-muted">{caption}</p>
        <h3 className="mt-0.5 line-clamp-2 text-[14px] font-semibold leading-snug tracking-[-0.01em]">{product.name}</h3>
        <div className="mt-auto flex items-end justify-between gap-1 pt-2">
          <p className="min-w-0 truncate text-[17px] font-extrabold tracking-[-0.02em]">
            {hasPriceRange(product) ? t('common.from', { price }) : price}
          </p>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={quickAdd}
            aria-label={t('product.add')}
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition-colors ${added ? 'bg-ok' : 'bg-ink'}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={added ? 'ok' : 'add'}
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.16 }}
              >
                {added ? <Check size={18} strokeWidth={2.6} /> : <Plus size={18} strokeWidth={2.6} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductCardSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`rounded-[22px] bg-soft p-2 ${compact ? 'w-[158px] shrink-0' : ''}`}>
      <div className="skeleton aspect-square rounded-[16px] !bg-white" />
      <div className="space-y-2 px-1 pb-1 pt-3">
        <div className="skeleton h-2.5 w-12 rounded-full !bg-white" />
        <div className="skeleton h-3.5 w-24 rounded-full !bg-white" />
        <div className="skeleton h-3.5 w-16 rounded-full !bg-white" />
      </div>
    </div>
  );
}
