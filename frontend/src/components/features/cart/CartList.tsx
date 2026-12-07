'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem } from '@/hooks/useCart';
import { colorLabel } from '@/lib/i18n';
import { money } from '@/lib/utils';
import { useLang, useT } from '@/store/langStore';

interface CartListProps {
  items: CartItem[];
  onQty: (item: CartItem, qty: number) => void;
}

export default function CartList({ items, onQty }: CartListProps) {
  const t = useT();
  const lang = useLang();
  return (
    <section className="mt-4 space-y-2.5 px-4">
      <AnimatePresence initial={false}>
        {items.map((item) => {
          const { key, qty, product, color, price, imageUrl } = item;
          return (
            <motion.div
              key={key}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -60, height: 0, marginTop: 0 }}
              className="flex items-center gap-3 overflow-hidden rounded-[22px] bg-soft p-2.5"
            >
              <img src={imageUrl} alt={product.name} className="h-[76px] w-[76px] shrink-0 rounded-2xl bg-white object-contain p-1" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14.5px] font-semibold">{product.name}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[13px] font-semibold text-ink/60">
                  {color && (
                    <>
                      <span className="h-3 w-3 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: color.hex }} />
                      <span className="truncate font-medium">{colorLabel(color.name, lang)}</span>
                      <span className="text-ink/25">·</span>
                    </>
                  )}
                  <span className="shrink-0">{money(price)}</span>
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex h-9 items-center rounded-xl bg-white px-0.5 shadow-sm">
                    <button onClick={() => onQty(item, qty - 1)} className="grid h-8 w-8 place-items-center text-ink/70" aria-label={t('common.decrease')}>
                      {qty === 1 ? <Trash2 size={15} className="text-danger" /> : <Minus size={15} strokeWidth={2.5} />}
                    </button>
                    <span className="w-6 text-center text-[14px] font-bold tabular-nums">{qty}</span>
                    <button onClick={() => onQty(item, qty + 1)} className="grid h-8 w-8 place-items-center text-ink/70" aria-label={t('common.increase')}>
                      <Plus size={15} strokeWidth={2.5} />
                    </button>
                  </div>
                  <span className="pr-1 text-[15px] font-extrabold">{money(price * qty)}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </section>
  );
}
