'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LoaderCircle, MapPin, Navigation, Phone, ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { closeApp, getLocation, haptic, requestPhone, useTelegram } from '@/hooks/useTelegram';
import type { Order } from '@/lib/types';
import { money } from '@/lib/utils';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';
import CartList from './CartList';
import OrderBump from './OrderBump';
import OrderSuccess from './OrderSuccess';
import PaymentPicker from './PaymentPicker';

export default function CartScreen() {
  const { isTelegram } = useTelegram();
  const { items, count, subtotal, total, bump, setBump, orderBump, setQty, placeOrder } = useCart();
  const config = useShopStore((s) => s.config);
  const me = useShopStore((s) => s.me);
  const loadAccount = useShopStore((s) => s.loadAccount);
  const setTab = useUiStore((s) => s.setTab);

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [payment, setPayment] = useState('naqd');
  const [locating, setLocating] = useState(false);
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

  const detectLocation = async () => {
    setError('');
    setLocating(true);
    try {
      setCoords(await getLocation());
      haptic.success();
    } catch (e) {
      fail((e as Error).message);
    } finally {
      setLocating(false);
    }
  };

  const submit = async () => {
    setError('');
    if (phone.replace(/\D/g, '').length < 9) return fail('Telefon raqamingizni kiriting');
    if (!address.trim() && !coords) return fail('Yetkazib berish manzilini kiriting yoki joylashuvni yuboring');

    setSubmitting(true);
    try {
      const { order } = await placeOrder({
        phone,
        location: address.trim(),
        latitude: coords?.lat ?? null,
        longitude: coords?.lng ?? null,
        paymentMethod: payment,
      });
      haptic.success();
      setSuccess(order);
      if (isTelegram) setTimeout(closeApp, 1800);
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
        <h1 className="mt-6 text-[22px] font-extrabold tracking-[-0.02em]">Savatchangiz bo'sh</h1>
        <p className="mt-2 text-[15px] text-muted">Katalogdan o'zingizga yoqqan aksessuarni tanlang</p>
        <button onClick={() => setTab('catalog', 'all')} className="mt-7 h-[52px] rounded-2xl bg-ink px-8 text-[15px] font-semibold text-white">
          Katalogga o'tish
        </button>
      </div>
    );
  }

  return (
    <div className="pb-nav" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
      <div className="flex items-baseline justify-between px-4">
        <h1 className="text-[26px] font-extrabold tracking-[-0.03em]">Savatcha</h1>
        <span className="text-[13px] font-medium text-muted">{count} ta mahsulot</span>
      </div>

      <CartList items={items} onQty={setQty} />

      {orderBump && <OrderBump offer={orderBump} checked={bump} onChange={setBump} />}

      <section className="mt-6 px-4">
        <h2 className="text-[17px] font-bold">Yetkazib berish</h2>

        <div className="mt-3 space-y-2.5">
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
                Telegram raqam
              </button>
            )}
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-soft px-4 pt-4">
            <MapPin size={18} className="mt-0.5 shrink-0 text-muted" />
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Manzil: shahar, ko'cha, uy, mo'ljal"
              rows={2}
              className="min-h-[56px] flex-1 resize-none bg-transparent pb-3 text-[15px] font-medium outline-none placeholder:font-normal placeholder:text-muted"
            />
          </div>

          <button
            onClick={detectLocation}
            disabled={locating}
            className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-[14px] font-semibold transition-colors ${
              coords ? 'bg-emerald-50 text-emerald-700' : 'bg-white text-ink ring-1 ring-line'
            }`}
          >
            {locating ? <LoaderCircle size={17} className="animate-spin" /> : <Navigation size={16} />}
            {coords ? `Joylashuv aniqlandi (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)})` : 'Joylashuvimni yuborish'}
          </button>
        </div>
      </section>

      <PaymentPicker methods={config?.paymentMethods ?? []} value={payment} onChange={setPayment} />

      <section className="mt-6 px-4">
        <div className="rounded-[24px] bg-soft p-4">
          <Row label={`Mahsulotlar (${count} ta)`} value={money(subtotal)} />
          {bump && orderBump && <Row label={orderBump.name} value={money(orderBump.price)} />}
          <Row label="Yetkazib berish" value={config?.deliveryPrice ? money(config.deliveryPrice) : 'Bepul'} />
          <div className="my-3 border-t border-dashed border-[#d9dce5]" />
          <div className="flex items-end justify-between">
            <span className="text-[15px] font-semibold text-ink/70">Jami</span>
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
          {submitting ? 'Yuborilmoqda...' : 'Buyurtmani tasdiqlash'}
        </motion.button>
        <p className="mt-3 text-center text-[12px] text-muted">Tasdiqlaganingizdan so'ng menejerimiz siz bilan bog'lanadi</p>
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1 text-[14px]">
      <span className="text-ink/60">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
