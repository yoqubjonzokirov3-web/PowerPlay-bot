'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { CircleCheck, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { haptic } from '@/hooks/useTelegram';
import { colorImage, colorPrice } from '@/lib/catalog';
import { textLabel } from '@/lib/catalogText';
import { categoryLabel, colorLabel } from '@/lib/i18n';
import type { Product } from '@/lib/types';
import { money } from '@/lib/utils';
import { useLang, useT } from '@/store/langStore';
import { useUiStore } from '@/store/uiStore';

/** Mahsulot ustiga bosilganda ochiladigan bottom sheet */
export default function ProductSheet() {
  const activeProduct = useUiStore((s) => s.activeProduct);
  const closeProduct = useUiStore((s) => s.closeProduct);

  useEffect(() => {
    if (!activeProduct) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [activeProduct]);

  return (
    <AnimatePresence>{activeProduct && <Sheet key={activeProduct.id} product={activeProduct} onClose={closeProduct} />}</AnimatePresence>
  );
}

function Sheet({ product, onClose }: { product: Product; onClose: () => void }) {
  const t = useT();
  const lang = useLang();
  const { addToCart } = useCart();
  const controls = useDragControls();
  const [qty, setQty] = useState(1);
  const [colorIdx, setColorIdx] = useState(0);

  const color = product.colors[colorIdx] ?? null;
  const price = colorPrice(product, color);
  const image = colorImage(product, color);

  const pickColor = (i: number) => {
    if (i === colorIdx) return;
    haptic.select();
    setColorIdx(i);
  };

  const add = () => {
    addToCart(product.id, qty, color?.name ?? null);
    haptic.success();
    onClose();
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 bg-night/45 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] max-w-[480px] flex-col overflow-hidden rounded-t-[30px] bg-white shadow-2xl"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 34, stiffness: 340 }}
        drag="y"
        dragControls={controls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 110 || info.velocity.y > 600) onClose();
        }}
      >
        <div className="relative shrink-0 touch-none" onPointerDown={(e) => controls.start(e)}>
          <div className="relative h-[300px] w-full bg-white">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.img
                key={image}
                src={image}
                alt={color ? `${product.name} — ${color.name}` : product.name}
                className="absolute inset-0 h-full w-full object-contain px-6 pb-8 pt-10"
                draggable={false}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            </AnimatePresence>
          </div>
          <div className="absolute left-1/2 top-2.5 h-1.5 w-11 -translate-x-1/2 rounded-full bg-ink/15" />
          <button
            onClick={onClose}
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute right-3.5 top-4 grid h-9 w-9 place-items-center rounded-full bg-soft text-ink"
            aria-label={t('common.close')}
          >
            <X size={18} strokeWidth={2.4} />
          </button>
          <div className="absolute bottom-3 left-4 flex gap-1.5">
            {product.bestseller && <span className="rounded-full bg-soft px-2.5 py-1 text-[11px] font-semibold">{t('product.hit')}</span>}
            {product.premium && <span className="rounded-full bg-night/85 px-2.5 py-1 text-[11px] font-semibold text-white">💎 Premium</span>}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-5">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-brand">
            {[product.brand, categoryLabel(product.category, lang)].filter(Boolean).join(' · ')}
          </p>
          <h2 className="mt-1 text-[23px] font-extrabold leading-tight tracking-[-0.02em]">{product.name}</h2>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[26px] font-extrabold tracking-[-0.02em]">{money(price)}</p>
            {product.warranty && (
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[12.5px] font-semibold text-emerald-700">
                <ShieldCheck size={15} strokeWidth={2.3} /> {t('product.warranty', { w: product.warranty })}
              </span>
            )}
          </div>

          {product.colors.length > 0 && (
            <div className="mt-4">
              <p className="text-[14px] font-semibold text-ink/70">
                {t('product.color')}: <span className="text-ink">{color ? colorLabel(color.name, lang) : ''}</span>
                {color?.price !== undefined && color.price !== product.price && (
                  <span className="ml-1.5 text-[12.5px] font-medium text-muted">({money(color.price)})</span>
                )}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5" role="radiogroup" aria-label={t('product.color')}>
                {product.colors.map((c, i) => {
                  const active = i === colorIdx;
                  return (
                    <button
                      key={c.name}
                      role="radio"
                      aria-checked={active}
                      aria-label={colorLabel(c.name, lang)}
                      onClick={() => pickColor(i)}
                      className={`grid h-11 w-11 place-items-center rounded-full transition-shadow ${active ? 'ring-2 ring-brand ring-offset-2' : 'ring-1 ring-line'}`}
                    >
                      <span className="h-8 w-8 rounded-full ring-1 ring-inset ring-black/10" style={{ background: c.hex }} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-soft py-1.5 pl-4 pr-1.5">
            <span className="text-[14px] font-semibold text-ink/70">{t('product.qty')}</span>
            <div className="flex h-10 items-center rounded-xl bg-white px-0.5 shadow-sm">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-9 w-9 place-items-center text-ink/70" aria-label={t('common.decrease')}>
                <Minus size={17} strokeWidth={2.4} />
              </button>
              <span className="w-7 text-center text-[16px] font-bold tabular-nums">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid h-9 w-9 place-items-center text-ink/70" aria-label={t('common.increase')}>
                <Plus size={17} strokeWidth={2.4} />
              </button>
            </div>
          </div>

          {product.description && <p className="mt-4 text-[15px] leading-relaxed text-ink/70">{textLabel(product.description, lang)}</p>}

          {product.features.length > 0 && (
            <div className="mt-6">
              <h3 className="text-[16px] font-bold">{t('product.features')}</h3>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px]">
                    <CircleCheck size={19} className="mt-[1px] shrink-0 text-brand" strokeWidth={2.2} />
                    <span>{textLabel(f, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="shrink-0 border-t border-line bg-white px-4 pt-3" style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom))' }}>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={add}
            className="h-14 w-full whitespace-nowrap rounded-2xl bg-brand px-3 text-[15.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(79,70,229,0.7)]"
          >
            {t('product.addFor', { price: money(price * qty) })}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}
