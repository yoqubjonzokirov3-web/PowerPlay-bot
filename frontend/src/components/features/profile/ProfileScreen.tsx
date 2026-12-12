'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LoaderCircle, Phone, Receipt, RefreshCw, RotateCcw, Wallet } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { closeApp, haptic, useTelegram } from '@/hooks/useTelegram';
import { shopApi } from '@/lib/api';
import { colorLabel, type TKey } from '@/lib/i18n';
import type { Order, OrderStatus } from '@/lib/types';
import { dateTime, money, som, toCents } from '@/lib/utils';
import { useLang, useT } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';
import SavedAddresses from './SavedAddresses';

const STATUS: Record<OrderStatus, { label: TKey; cls: string }> = {
  kutilmoqda: { label: 'status.kutilmoqda', cls: 'bg-amber-50 text-amber-700' },
  kelishildi: { label: 'status.kelishildi', cls: 'bg-brand-50 text-brand' },
  tolandi: { label: 'status.tolandi', cls: 'bg-emerald-50 text-emerald-700' },
  yetkazildi: { label: 'status.yetkazildi', cls: 'bg-emerald-50 text-emerald-700' },
  bekor: { label: 'status.bekor', cls: 'bg-soft text-muted' },
};

export default function ProfileScreen() {
  const t = useT();
  const lang = useLang();
  const { user, isTelegram } = useTelegram();
  const me = useShopStore((s) => s.me);
  const orders = useShopStore((s) => s.orders);
  const ordersLoading = useShopStore((s) => s.ordersLoading);
  const loadAccount = useShopStore((s) => s.loadAccount);
  const { reorder } = useCart();

  const name = me?.name || [user?.first_name, user?.last_name].filter(Boolean).join(' ') || t('common.guest');
  const username = me?.username || user?.username;
  // Faqat to'langan buyurtmalar
  const spent =
    orders.filter((o) => o.status === 'tolandi' || o.status === 'yetkazildi').reduce((s, o) => s + toCents(o.agreedTotal ?? o.total), 0) / 100;

  const [payingId, setPayingId] = useState<number | null>(null);

  /** To'lov usullari botga yuboriladi va Mini App yopiladi — mijoz suhbatda tanlaydi */
  const pay = async (order: Order) => {
    const { showToast } = useUiStore.getState();
    setPayingId(order.id);
    try {
      const { notified } = await shopApi.requestPayment(order.id);
      showToast(t(notified ? 'profile.paySent' : 'profile.payFailed'));
      if (notified) haptic.success();
      else haptic.error();
      if (notified && isTelegram) setTimeout(closeApp, 900);
    } catch (e) {
      haptic.error();
      showToast((e as Error).message);
      loadAccount();
    } finally {
      setPayingId(null);
    }
  };

  return (
    <div className="pb-nav" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
      <h1 className="px-4 text-[26px] font-extrabold tracking-[-0.03em]">{t('profile.title')}</h1>

      <section className="mt-4 px-4">
        <div className="relative overflow-hidden rounded-[28px] bg-night p-5 text-white">
          <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-brand/50 blur-3xl" />
          <div className="relative flex items-center gap-3.5">
            {user?.photo_url ? (
              <img src={user.photo_url} alt="" className="h-14 w-14 rounded-full object-cover ring-2 ring-white/20" />
            ) : (
              <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand to-violet-500 text-[22px] font-bold">
                {name[0]?.toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-[18px] font-bold">{name}</p>
              {username && <p className="text-[13px] text-white/60">@{username}</p>}
              <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-white/75">
                <Phone size={13} /> {me?.phone || t('profile.noPhone')}
              </p>
            </div>
          </div>
          <div className="relative mt-5 grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
              <p className="text-[11.5px] text-white/60">{t('profile.orders')}</p>
              <p className="mt-1 text-[16.5px] font-extrabold">{t('profile.ordersCount', { n: orders.length })}</p>
            </div>
            <div className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
              <p className="text-[11.5px] text-white/60">{t('profile.spent')}</p>
              <p className="mt-1 truncate text-[16.5px] font-extrabold">{money(spent)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-7 px-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-extrabold tracking-[-0.02em]">{t('profile.myOrders')}</h2>
          <button onClick={loadAccount} className="grid h-9 w-9 place-items-center rounded-full bg-soft text-ink/70" aria-label={t('profile.refresh')}>
            <RefreshCw size={16} className={ordersLoading ? 'animate-spin' : ''} />
          </button>
        </div>

        {!ordersLoading && orders.length === 0 && (
          <div className="mt-4 flex flex-col items-center rounded-[24px] bg-soft px-6 py-10 text-center">
            <Receipt size={30} className="text-muted" strokeWidth={1.6} />
            <p className="mt-3 text-[15px] font-semibold">{t('profile.noOrders.title')}</p>
            <p className="mt-1 text-[13px] text-muted">{t('profile.noOrders.text')}</p>
          </div>
        )}

        <div className="mt-4 space-y-3">
          {orders.map((o, i) => {
            const st = STATUS[o.status] ?? STATUS.kutilmoqda;
            return (
              <motion.article
                key={o.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i, 6) * 0.04 }}
                className="rounded-[24px] bg-white p-4 ring-1 ring-line"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[15px] font-bold">{t('profile.order', { id: o.id })}</p>
                    <p className="text-[12px] text-muted">{dateTime(o.createdAt, lang)}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${st.cls}`}>{t(st.label)}</span>
                </div>

                <div className="mt-3 space-y-2">
                  {o.items.map((it, idx) => (
                    <div key={idx} className="flex items-center gap-2.5">
                      <img src={it.imageUrl} alt="" className="h-10 w-10 rounded-xl bg-soft object-cover" />
                      <p className="min-w-0 flex-1 truncate text-[13.5px]">
                        {it.name}
                        {it.color && <span className="text-muted"> · {colorLabel(it.color, lang)}</span>} <span className="text-muted">× {it.qty}</span>
                      </p>
                      <span className="text-[13px] font-semibold">{money(it.price * it.qty)}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                  <span className="text-[13px] text-muted">{t(o.agreedTotal === null ? 'profile.catalogPrice' : 'profile.agreedPrice')}</span>
                  <span className="text-right">
                    {o.agreedTotal !== null && o.agreedTotal < o.total && (
                      <span className="mr-1.5 text-[13px] text-muted line-through">{money(o.total)}</span>
                    )}
                    <span className="text-[17px] font-extrabold">{money(o.agreedTotal ?? o.total)}</span>
                    {o.agreedSom !== null && <span className="block text-[12px] text-muted">{som(o.agreedSom, t('profile.som'))}</span>}
                  </span>
                </div>

                {o.status === 'kutilmoqda' && <p className="mt-2 text-[12.5px] leading-snug text-muted">{t('profile.hint.kutilmoqda')}</p>}
                {o.status === 'kelishildi' && o.hasReceipt && <p className="mt-2 text-[12.5px] leading-snug text-muted">{t('profile.hint.receipt')}</p>}
                {o.status === 'kelishildi' && !o.hasReceipt && (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => pay(o)}
                    disabled={payingId !== null}
                    className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand text-[14.5px] font-semibold text-white disabled:opacity-70"
                  >
                    {payingId === o.id ? <LoaderCircle size={17} className="animate-spin" /> : <Wallet size={17} />} {t('profile.pay')}
                  </motion.button>
                )}

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => reorder(o)}
                  className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-soft text-[14px] font-semibold text-brand"
                >
                  <RotateCcw size={16} /> {t('profile.reorder')}
                </motion.button>
              </motion.article>
            );
          })}
        </div>
      </section>

      <SavedAddresses />
    </div>
  );
}
