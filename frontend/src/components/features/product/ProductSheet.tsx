'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { CircleCheck, MapPin, Minus, Plus, ShieldCheck, Truck, Wallet, X, type LucideIcon } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { haptic, openLink } from '@/hooks/useTelegram';
import type { Product } from '@/lib/types';
import { money } from '@/lib/utils';
import { useT } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { usePaymentLabel } from '@/components/features/cart/PaymentPicker';
import { useUiStore } from '@/store/uiStore';

interface TrustItem {
  icon: LucideIcon;
  title: string;
  text: string;
  onClick?: () => void;
  wide?: boolean;
}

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
  const paymentLabel = usePaymentLabel();
  const config = useShopStore((s) => s.config);
  const { addToCart } = useCart();
  const controls = useDragControls();
  const [qty, setQty] = useState(1);

  const add = () => {
    addToCart(product.id, qty);
    haptic.success();
    onClose();
  };

  const trust: TrustItem[] = [
    { icon: Truck, title: t('product.delivery'), text: t('product.deliveryText', { price: money(config?.deliveryPrice ?? 0) }) },
  ];
  if (config?.address) trust.push({ icon: MapPin, title: t('product.shop'), text: config.address, onClick: () => openLink(config.mapUrl) });
  if (config?.paymentMethods.length) {
    trust.push({ icon: Wallet, title: t('product.payment'), text: config.paymentMethods.map(paymentLabel).join(' · '), wide: true });
  }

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
          <div className="h-[290px] w-full bg-soft">
            <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" draggable={false} />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/25 to-transparent" />
          <div className="absolute left-1/2 top-2.5 h-1.5 w-11 -translate-x-1/2 rounded-full bg-white/80" />
          <button
            onClick={onClose}
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute right-3.5 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink shadow backdrop-blur"
            aria-label={t('common.close')}
          >
            <X size={18} strokeWidth={2.4} />
          </button>
          <div className="absolute bottom-3 left-4 flex gap-1.5">
            {product.bestseller && <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold">{t('product.hit')}</span>}
            {product.premium && <span className="rounded-full bg-night/85 px-2.5 py-1 text-[11px] font-semibold text-white">💎 Premium</span>}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-5">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-brand">{product.category}</p>
          <h2 className="mt-1 text-[23px] font-extrabold leading-tight tracking-[-0.02em]">{product.name}</h2>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[26px] font-extrabold tracking-[-0.02em]">{money(product.price)}</p>
            {product.warranty && (
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[12.5px] font-semibold text-emerald-700">
                <ShieldCheck size={15} strokeWidth={2.3} /> {t('product.warranty', { w: product.warranty })}
              </span>
            )}
          </div>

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

          {product.description && <p className="mt-4 text-[15px] leading-relaxed text-ink/70">{product.description}</p>}

          {product.features.length > 0 && (
            <div className="mt-6">
              <h3 className="text-[16px] font-bold">{t('product.features')}</h3>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px]">
                    <CircleCheck size={19} className="mt-[1px] shrink-0 text-brand" strokeWidth={2.2} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            {trust.map(({ icon: Icon, title, text, onClick, wide }) => {
              const body = (
                <>
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-sm">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold leading-tight">{title}</p>
                    <p className="mt-0.5 text-[11px] leading-tight text-muted">{text}</p>
                  </div>
                </>
              );
              const cls = `flex items-center gap-2.5 rounded-2xl bg-soft p-3 text-left ${wide ? 'col-span-2' : ''}`;
              return onClick ? (
                <button key={title} onClick={onClick} className={cls}>
                  {body}
                </button>
              ) : (
                <div key={title} className={cls}>
                  {body}
                </div>
              );
            })}
          </div>
        </div>

        <div className="shrink-0 border-t border-line bg-white px-4 pt-3" style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom))' }}>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={add}
            className="h-14 w-full whitespace-nowrap rounded-2xl bg-brand px-3 text-[15.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(79,70,229,0.7)]"
          >
            {t('product.addFor', { price: money(product.price * qty) })}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}
