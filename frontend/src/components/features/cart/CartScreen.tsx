'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Home, LoaderCircle, MapPin, Phone, ShoppingBag, Store, Trash2, Truck } from 'lucide-react';
import LocationField, { type Coords } from '@/components/features/location/LocationField';
import { useCart } from '@/hooks/useCart';
import { closeApp, confirmDialog, haptic, openLink, requestPhone, useTelegram } from '@/hooks/useTelegram';
import type { DeliveryType, Order, SavedAddress } from '@/lib/types';
import { colorLabel } from '@/lib/i18n';
import { money } from '@/lib/utils';
import { useAddressStore } from '@/store/addressStore';
import { useLang, useT } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';
import CartList from './CartList';
import OrderSuccess from './OrderSuccess';

export default function CartScreen() {
  const t = useT();
  const lang = useLang();
  const { isTelegram } = useTelegram();
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('yetkazish');
  const pickup = deliveryType === 'olib_ketish';
  const { items, delivery, total, setQty, clearCart, placeOrder } = useCart({ pickup });
  const config = useShopStore((s) => s.config);
  const me = useShopStore((s) => s.me);
  const loadAccount = useShopStore((s) => s.loadAccount);
  const setTab = useUiStore((s) => s.setTab);
  const savedAddresses = useAddressStore((s) => s.addresses);

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [coords, setCoords] = useState<Coords | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState<Order | null>(null);

  useEffect(() => {
    if (me?.phone && !phone) setPhone(me.phone);
  }, [me, phone]);

  const fail = (message: string) => {
    setError(message);
    haptic.error();
  };

  const sharePhone = async () => {
    const result = await requestPhone();
    if (!result) return;
    if (result !== 'shared') return setPhone(result);
    // Raqam bot orqali keldi — backend saqlaguncha biroz kutib, profilni qayta yuklaymiz
    setTimeout(loadAccount, 1500);
  };

  const pickAddress = (a: SavedAddress) => {
    haptic.select();
    setError('');
    setSelectedAddress(a.id);
    setAddress(a.address);
    setCoords(a.lat !== null && a.lng !== null ? { lat: a.lat, lng: a.lng } : null);
  };

  const askClear = async () => {
    if (await confirmDialog(t('cart.clearConfirm'))) clearCart();
  };

  const submit = async () => {
    setError('');
    if (phone.replace(/\D/g, '').length < 9) return fail(t('cart.err.phone'));
    if (!pickup && !address.trim() && !coords) return fail(t('cart.err.address'));

    setSubmitting(true);
    try {
      const { order } = await placeOrder({
        phone,
        deliveryType,
        location: pickup ? '' : address.trim(),
        latitude: pickup ? null : (coords?.lat ?? null),
        longitude: pickup ? null : (coords?.lng ?? null),
        lang,
      });
      // Manzil keyingi buyurtmalar uchun saqlanadi (Profil → Saqlangan manzillar)
      if (!pickup) {
        useAddressStore.getState().add({ label: '', address: address.trim(), lat: coords?.lat ?? null, lng: coords?.lng ?? null });
      }
      haptic.success();
      setSuccess(order);
      if (isTelegram) setTimeout(closeApp, 2500);
    } catch (e) {
      fail((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <OrderSuccess
        order={success}
        showHomeButton={!isTelegram}
        onHome={() => {
          setSuccess(null);
          setTab('home');
        }}
      />
    );
  }

  if (items.length === 0) {
    return (
      <div className="pb-nav flex min-h-[100dvh] flex-col items-center justify-center px-8 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="grid h-24 w-24 place-items-center rounded-[32px] bg-soft"
        >
          <ShoppingBag size={40} className="text-muted" strokeWidth={1.6} />
        </motion.div>
        <h1 className="mt-6 text-[22px] font-extrabold tracking-[-0.02em]">{t('cart.empty.title')}</h1>
        <p className="mt-2 text-[15px] text-muted">{t('cart.empty.text')}</p>
        <button onClick={() => setTab('catalog', null)} className="mt-7 h-[52px] rounded-2xl bg-ink px-8 text-[15px] font-semibold text-white">
          {t('cart.empty.cta')}
        </button>
      </div>
    );
  }

  return (
    <div className="pb-nav" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
      <div className="flex items-center justify-between px-4">
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">{t('cart.title')}</h1>
        <button
          onClick={askClear}
          className="flex h-9 items-center gap-1.5 rounded-full bg-rose-50 px-3.5 text-[13px] font-semibold text-danger active:scale-[0.97]"
        >
          <Trash2 size={15} strokeWidth={2.2} /> {t('cart.clear')}
        </button>
      </div>

      <CartList items={items} onQty={setQty} />

      <section className="mt-6 px-4">
        <h2 className="text-[17px] font-bold">{t('cart.howToGet')}</h2>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {(
            [
              { id: 'yetkazish', icon: Truck, label: t('cart.courier'), hint: t('common.from', { price: money(config?.deliveryPrice ?? 0) }) },
              { id: 'olib_ketish', icon: Store, label: t('cart.pickup'), hint: t('cart.pickupFree') },
            ] as const
          ).map(({ id, icon: Icon, label, hint }) => {
            const active = deliveryType === id;
            return (
              <button
                key={id}
                aria-pressed={active}
                onClick={() => {
                  haptic.select();
                  setError('');
                  setDeliveryType(id);
                }}
                className={`flex flex-col items-start rounded-2xl p-3.5 text-left transition-all ${
                  active ? 'bg-white ring-2 ring-brand' : 'bg-soft ring-1 ring-transparent'
                }`}
              >
                <Icon size={20} className={active ? 'text-brand' : 'text-muted'} />
                <span className="mt-2 text-[13.5px] font-semibold leading-tight">{label}</span>
                <span className="mt-0.5 text-[12px] text-muted">{hint}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 space-y-2.5">
          <div className="flex h-14 items-center gap-3 rounded-2xl bg-soft pl-4 pr-1.5">
            <Phone size={18} className="shrink-0 text-muted" />
            <input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 90 123 45 67"
              className="h-full min-w-0 flex-1 bg-transparent text-[15px] font-medium outline-none placeholder:font-normal placeholder:text-muted"
            />
            {isTelegram && (
              <button onClick={sharePhone} className="h-11 shrink-0 rounded-xl bg-white px-3 text-[12.5px] font-semibold text-brand shadow-sm">
                {t('cart.telegramPhone')}
              </button>
            )}
          </div>

          {pickup && (
            <div className="flex items-center gap-3 rounded-2xl bg-soft px-4 py-3.5">
              <Store size={18} className="shrink-0 text-muted" />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-medium">{config?.address}</p>
                {config?.mapUrl && (
                  <button onClick={() => openLink(config.mapUrl)} className="mt-0.5 flex items-center gap-1 text-[12.5px] font-semibold text-brand">
                    {t('loc.openMap')} <ExternalLink size={12} />
                  </button>
                )}
              </div>
            </div>
          )}

          {!pickup && savedAddresses.length > 0 && (
            <div>
              <p className="px-1 pb-1.5 pt-1 text-[12.5px] font-semibold text-muted">{t('cart.savedAddresses')}</p>
              <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
                {savedAddresses.map((a) => {
                  const active = selectedAddress === a.id;
                  return (
                    <button
                      key={a.id}
                      onClick={() => pickAddress(a)}
                      className={`flex max-w-[220px] shrink-0 items-center gap-2 rounded-2xl px-3 py-2 text-left transition-colors ${
                        active ? 'bg-brand text-white' : 'bg-soft text-ink'
                      }`}
                    >
                      <Home size={15} className={`shrink-0 ${active ? 'text-white' : 'text-brand'}`} />
                      <span className="min-w-0">
                        <span className="block truncate text-[12.5px] font-bold">{a.label || t('addr.default')}</span>
                        <span className={`block truncate text-[11.5px] ${active ? 'text-white/75' : 'text-muted'}`}>
                          {a.address || `${a.lat?.toFixed(4)}, ${a.lng?.toFixed(4)}`}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {!pickup && (
            <>
              <div className="flex items-start gap-3 rounded-2xl bg-soft px-4 pt-4">
                <MapPin size={18} className="mt-0.5 shrink-0 text-muted" />
                <textarea
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    setSelectedAddress(null);
                  }}
                  placeholder={t('cart.addressPlaceholder')}
                  rows={2}
                  className="min-h-[56px] flex-1 resize-none bg-transparent pb-3 text-[15px] font-medium outline-none placeholder:font-normal placeholder:text-muted"
                />
              </div>

              <LocationField
                value={coords}
                onChange={(c) => {
                  setCoords(c);
                  setSelectedAddress(null);
                }}
                onError={setError}
              />
            </>
          )}
        </div>
      </section>

      <section className="mt-6 px-4">
        <div className="rounded-[24px] bg-soft p-4">
          {items.map(({ key, qty, product, color, price }) => (
            <div key={key} className="flex items-start justify-between gap-3 py-1 text-[14px]">
              <span className="min-w-0 text-ink/75">
                {product.name}
                {color && <span className="text-muted"> · {colorLabel(color.name, lang)}</span>}{' '}
                <span className="whitespace-nowrap text-muted">× {qty}</span>
              </span>
              <span className="shrink-0 font-semibold">{money(price * qty)}</span>
            </div>
          ))}
          {!pickup && (
            <>
              <div className="flex items-start justify-between gap-3 py-1 text-[14px]">
                <span className="text-ink/75">{t('cart.delivery')}</span>
                <span className="shrink-0 font-semibold">{t('common.from', { price: money(delivery) })}</span>
              </div>
              <p className="mt-1 text-[12px] leading-snug text-muted">{t('cart.deliveryNote')}</p>
            </>
          )}
          <div className="my-3 border-t border-dashed border-[#d9dce5]" />
          <div className="flex items-end justify-between">
            <span className="text-[15px] font-semibold text-ink/70">{t('cart.catalogTotal')}</span>
            <motion.span key={total} initial={{ scale: 0.92 }} animate={{ scale: 1 }} className="text-[28px] font-extrabold tracking-[-0.03em]">
              {money(total)}
            </motion.span>
          </div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 rounded-2xl bg-rose-50 px-4 py-3 text-[13.5px] font-medium text-rose-600"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={submit}
          disabled={submitting}
          className="mt-4 flex h-[58px] w-full items-center justify-center gap-2 rounded-[20px] bg-brand text-[16px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(79,70,229,0.75)] disabled:opacity-70"
        >
          {submitting && <LoaderCircle size={20} className="animate-spin" />}
          {submitting ? t('cart.submitting') : t('cart.submit')}
        </motion.button>
        <p className="mt-3 text-center text-[12.5px] leading-snug text-muted">{t('cart.afterSubmit')}</p>
      </section>
    </div>
  );
}
