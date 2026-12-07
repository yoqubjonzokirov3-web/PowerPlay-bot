'use client';

import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import type { Product } from '@/lib/types';
import { money } from '@/lib/utils';
import { useT } from '@/store/langStore';
import { useUiStore } from '@/store/uiStore';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const t = useT();
  const openProduct = useUiStore((s) => s.openProduct);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const quickAdd = (e: MouseEvent) => {
    e.stopPropagation();
    addToCart(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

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
        <img src={product.imageUrl} alt={product.name} loading="lazy" className="h-full w-full object-cover" />
        {product.bestseller && (
          <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-[3px] text-[10px] font-semibold text-ink backdrop-blur">
            {t('product.hit')}
          </span>
        )}
        {product.premium && (
          <span className="absolute right-2 top-2 rounded-full bg-night/80 px-2 py-[3px] text-[10px] font-semibold text-white backdrop-blur">
            Premium
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pb-0.5 pt-2.5">
        <p className="text-[11px] font-medium text-muted">{product.category}</p>
        <h3 className="mt-0.5 line-clamp-2 text-[14px] font-semibold leading-snug tracking-[-0.01em]">{product.name}</h3>
        <div className="mt-auto flex items-end justify-between gap-1 pt-2">
          <p className="min-w-0 truncate text-[17px] font-extrabold tracking-[-0.02em]">{money(product.price)}</p>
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
