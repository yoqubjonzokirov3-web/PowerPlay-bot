'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ExternalLink, MapPin, Receipt, RefreshCw, Search, ShoppingCart, Store, Trash2 } from 'lucide-react';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import EmptyState from '@/components/ui/EmptyState';
import ErrorBar from '@/components/ui/ErrorBar';
import PageHeader from '@/components/ui/PageHeader';
import StatCard from '@/components/ui/StatCard';
import { adminApi } from '@/lib/api';
import type { AdminStats, Order, OrderStatus, OrderUpdate, PaymentSettings } from '@/lib/types';
import { date, money, PAYMENT_LABELS, som, time } from '@/lib/utils';
import AgreePriceModal from './AgreePriceModal';
import ReceiptModal from './ReceiptModal';

const POLL_MS = 5000;
const TITLE = 'PowerPlay Admin';

const STATUS: Record<OrderStatus, { label: string; cls: string }> = {
  kutilmoqda: { label: "Yangi so'rov", cls: 'bg-amber-50 text-amber-700' },
  kelishildi: { label: 'Narx kelishildi', cls: 'bg-brand-50 text-brand' },
  tolandi: { label: "To'landi", cls: 'bg-emerald-50 text-emerald-700' },
  yetkazildi: { label: 'Topshirildi', cls: 'bg-emerald-600 text-white' },
  bekor: { label: 'Bekor qilindi', cls: 'bg-soft text-muted' },
};

const FILTERS: { id: OrderStatus | ''; label: string }[] = [
  { id: '', label: 'Barchasi' },
  ...(Object.keys(STATUS) as OrderStatus[]).map((id) => ({ id, label: STATUS[id].label })),
];

type NextStatus = 'tolandi' | 'yetkazildi' | 'bekor';

/** Tasdiq oynasi matnlari: har bir amaldan keyin mijozga botda xabar ketadi */
const CONFIRM: Record<NextStatus, { title: string; label: string; text: (o: Order) => string }> = {
  tolandi: {
    title: "To'lovni tasdiqlash",
    label: 'Ha, pul olindi',
    text: (o) => `#${o.id} buyurtma uchun ${money(o.agreedTotal ?? o.total)} olindimi? Mijozga "To'lovingiz tasdiqlandi" xabari boradi.`,
  },
  yetkazildi: {
    title: 'Buyurtmani topshirish',
    label: 'Ha, topshirildi',
    text: (o) => `#${o.id} buyurtma mijozga topshirildimi? Mijozga rahmat xabari boradi.`,
  },
  bekor: {
    title: 'Buyurtmani bekor qilish',
    label: 'Bekor qilish',
    text: (o) =>
      `#${o.id} buyurtma bekor qilinadi va mijozga xabar boradi. Bu amalni qaytarib bo'lmaydi.${
        o.status === 'tolandi' ? " Diqqat: mijoz pul to'lagan — pulni o'zingiz qaytarasiz." : ''
      }`,
  },
};

const NOT_NOTIFIED = "Saqlandi, lekin mijozga bot xabari yetib bormadi. Unga o'zingiz qo'ng'iroq qiling.";

const Action = ({ onClick, primary, children }: { onClick: () => void; primary?: boolean; children: ReactNode }) => (
  <button
    onClick={onClick}
    className={`flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[12.5px] font-semibold ${
      primary ? 'bg-ink text-white' : 'border border-line text-ink/70 hover:bg-soft'
    }`}
  >
    {children}
  </button>
);

export default function OrdersView() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [filter, setFilter] = useState<OrderStatus | ''>('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [newIds, setNewIds] = useState<Set<number>>(() => new Set());
  const [toDelete, setToDelete] = useState<Order | null>(null);
  const [toConfirm, setToConfirm] = useState<{ order: Order; status: NextStatus } | null>(null);
  const [agreeing, setAgreeing] = useState<Order | null>(null);
  const [receiptOf, setReceiptOf] = useState<Order | null>(null);
  const [payment, setPayment] = useState<PaymentSettings | null>(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  /** Botdagi tugmadan: /admin?order=12 */
  const linkedId = useRef<number | null>(null);
  const maxSeenId = useRef<number | null>(null);

  const load = useCallback(async () => {
    try {
      const [list, s] = await Promise.all([adminApi.orders(), adminApi.stats()]);
      const seen = maxSeenId.current;
      if (seen !== null) {
        const fresh = list.filter((o) => o.id > seen).map((o) => o.id);
        if (fresh.length) {
          setNewIds((prev) => new Set([...prev, ...fresh]));
          document.title = `(${fresh.length}) Yangi buyurtma — ${TITLE}`;
        }
      }
      maxSeenId.current = list.reduce((m, o) => Math.max(m, o.id), seen ?? 0);
      setOrders(list);
      if (linkedId.current !== null) {
        const linked = list.find((o) => o.id === linkedId.current);
        linkedId.current = null;
        if (linked) {
          setQuery(`#${linked.id}`);
          if (linked.status === 'kutilmoqda') setAgreeing(linked);
          else if (linked.status === 'kelishildi' && linked.hasReceipt) setReceiptOf(linked);
        }
      }
      setStats(s);
      setUpdatedAt(new Date());
      setError('');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    linkedId.current = Number(new URLSearchParams(window.location.search).get('order')) || null;
    adminApi
      .paymentSettings()
      .then(setPayment)
      .catch(() => {});
    load();
    const timer = setInterval(() => document.visibilityState === 'visible' && load(), POLL_MS);
    const onFocus = () => {
      document.title = TITLE;
    };
    window.addEventListener('focus', onFocus);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', onFocus);
      document.title = TITLE;
    };
  }, [load]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (filter && o.status !== filter) return false;
      if (!q) return true;
      if (/^#\d+$/.test(q)) return o.id === Number(q.slice(1));
      return [o.id, o.user?.name, o.user?.phone, o.user?.username, o.location].join(' ').toLowerCase().includes(q);
    });
  }, [orders, filter, query]);

  const onUpdated = ({ order, notified }: OrderUpdate) => {
    setOrders((prev) => prev.map((o) => (o.id === order.id ? order : o)));
    setNotice(notified ? '' : NOT_NOTIFIED);
    setAgreeing(null);
    setReceiptOf(null);
    setToConfirm(null);
    load();
  };

  const confirmStatus = async () => {
    if (!toConfirm) return;
    setBusy(true);
    try {
      onUpdated(await adminApi.setOrderStatus(toConfirm.order.id, toConfirm.status));
    } catch (e) {
      setToConfirm(null);
      await load();
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    setBusy(true);
    try {
      await adminApi.deleteOrder(toDelete.id);
      setToDelete(null);
      load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Buyurtmalar"
        subtitle={
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Jonli — har {POLL_MS / 1000} soniyada yangilanadi{updatedAt && ` · ${time(updatedAt, true)}`}
          </span>
        }
      >
        <button onClick={load} className="flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-[13.5px] font-medium hover:bg-soft">
          <RefreshCw size={15} /> Yangilash
        </button>
      </PageHeader>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Bugungi buyurtmalar" value={stats?.today ?? '—'} hint={`Jami: ${stats?.total ?? 0} ta`} />
        <StatCard label="Narx kelishish kerak" value={stats?.pending ?? '—'} hint="Yangi so'rovlar" accent="text-amber-600" />
        <StatCard
          label="To'lov kutilmoqda"
          value={stats?.agreed ?? '—'}
          hint={stats?.receipts ? `🧾 ${stats.receipts} ta chek tekshirilishi kerak` : `Topshirish kerak: ${stats?.paid ?? 0} ta`}
          accent="text-brand"
        />
        <StatCard
          label="Tushum (to'langan)"
          value={stats ? money(stats.revenue) : '—'}
          hint={`Topshirildi: ${stats?.delivered ?? 0} ta · ${stats?.customers ?? 0} ta mijoz`}
          accent="text-emerald-600"
        />
      </div>

      {payment && !payment.cardNumber && (
        <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-[13.5px] text-amber-800">
          Karta raqami kiritilmagan — mijozlar Click, Payme va Paynet orqali to'lay olmaydi.{' '}
          <Link href="/admin/settings" className="font-semibold underline">
            Kartani kiritish
          </Link>
        </p>
      )}
      {notice && (
        <p className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-amber-50 px-4 py-3 text-[13.5px] font-medium text-amber-800">
          {notice}
          <button onClick={() => setNotice('')} className="shrink-0 font-semibold underline">
            Tushunarli
          </button>
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="no-scrollbar flex max-w-full overflow-x-auto rounded-xl bg-soft p-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                filter === f.id ? 'bg-white text-ink shadow-sm' : 'text-ink/60'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input pl-10" placeholder="Ism, telefon yoki ID..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>

      <ErrorBar message={error} onRetry={load} />

      <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[1040px] text-left text-[13.5px]">
          <thead className="bg-soft text-[12px] font-semibold uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-3">#</th>
              <th className="px-3 py-3">Mijoz</th>
              <th className="px-3 py-3">Holati va keyingi qadam</th>
              <th className="px-3 py-3">Telefon</th>
              <th className="px-3 py-3">Nima oldi</th>
              <th className="px-4 py-3 text-right">Jami</th>
              <th className="px-3 py-3">Qanday oladi</th>
              <th className="px-3 py-3">To'lov</th>
              <th className="px-3 py-3">Sana</th>
              <th className="px-3 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {loading &&
              [0, 1, 2].map((i) => (
                <tr key={i}>
                  <td colSpan={10} className="px-4 py-4">
                    <div className="h-4 animate-pulse rounded bg-soft" />
                  </td>
                </tr>
              ))}

            {!loading &&
              visible.map((o) => (
                <tr key={o.id} className={`align-top hover:bg-soft/60 ${newIds.has(o.id) ? 'row-new' : ''}`}>
                  <td className="px-3 py-3.5 font-semibold">
                    {o.id}
                    {newIds.has(o.id) && (
                      <span className="ml-1.5 rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-bold text-white">Yangi</span>
                    )}
                  </td>
                  <td className="px-3 py-3.5">
                    <p className="font-semibold">{o.user?.name ?? '—'}</p>
                    {o.user?.username && <p className="text-[12px] text-muted">@{o.user.username}</p>}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-[12.5px] font-semibold ${STATUS[o.status].cls}`}>
                      {STATUS[o.status].label}
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5 empty:hidden">
                      {o.status === 'kutilmoqda' && (
                        <Action primary onClick={() => setAgreeing(o)}>
                          Narxni kiritish
                        </Action>
                      )}
                      {o.status === 'kelishildi' && !o.hasReceipt && (
                        <>
                          <Action primary onClick={() => setToConfirm({ order: o, status: 'tolandi' })}>
                            Pul olindi
                          </Action>
                          <Action onClick={() => setAgreeing(o)}>Narxni o'zgartirish</Action>
                        </>
                      )}
                      {o.hasReceipt && (
                        <Action primary={o.status === 'kelishildi'} onClick={() => setReceiptOf(o)}>
                          <Receipt size={14} /> {o.status === 'kelishildi' ? 'Chekni tekshirish' : 'Chek'}
                        </Action>
                      )}
                      {o.status === 'tolandi' && (
                        <Action primary onClick={() => setToConfirm({ order: o, status: 'yetkazildi' })}>
                          Topshirildi
                        </Action>
                      )}
                      {(o.status === 'kutilmoqda' || o.status === 'kelishildi' || o.status === 'tolandi') && (
                        <Action onClick={() => setToConfirm({ order: o, status: 'bekor' })}>Bekor qilish</Action>
                      )}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5">
                    {o.user?.phone ? (
                      <a href={`tel:${o.user.phone}`} className="font-medium hover:text-brand">
                        {o.user.phone}
                      </a>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="min-w-[210px] px-3 py-3.5">
                    <ul className="space-y-0.5">
                      {o.items.map((it, i) => (
                        <li key={i}>
                          {it.name}
                          {it.color && <span className="text-ink/60"> · {it.color}</span>} <span className="text-muted">× {it.qty}</span>
                          {it.bump && <span className="ml-1 rounded bg-brand-50 px-1 text-[10.5px] font-semibold text-brand">bump</span>}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-right">
                    {o.agreedTotal !== null && o.agreedTotal !== o.total && (
                      <p className="text-[12px] text-muted line-through">{money(o.total)}</p>
                    )}
                    <p className="font-bold">{money(o.agreedTotal ?? o.total)}</p>
                    {o.agreedSom !== null && <p className="text-[12px] text-muted">{som(o.agreedSom)}</p>}
                  </td>
                  <td className="min-w-[160px] max-w-[220px] px-3 py-3.5">
                    <p className="flex items-start gap-1.5">
                      {o.deliveryType === 'olib_ketish' ? (
                        <Store size={14} className="mt-0.5 shrink-0 text-muted" />
                      ) : (
                        <MapPin size={14} className="mt-0.5 shrink-0 text-muted" />
                      )}
                      <span className="break-words">{o.location}</span>
                    </p>
                    {o.latitude != null && o.longitude != null && (
                      <a
                        href={`https://maps.google.com/?q=${o.latitude},${o.longitude}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-[12px] font-medium text-brand hover:underline"
                      >
                        Xaritada ochish <ExternalLink size={11} />
                      </a>
                    )}
                  </td>
                  <td className="px-3 py-3.5">
                    {o.paymentMethod ? (PAYMENT_LABELS[o.paymentMethod] ?? o.paymentMethod) : <span className="text-muted">Tanlanmagan</span>}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5">
                    <p>{date(o.createdAt)}</p>
                    <p className="text-[12px] text-muted">{time(o.createdAt)}</p>
                  </td>
                  <td className="px-3 py-3.5 text-right">
                    <button
                      onClick={() => setToDelete(o)}
                      className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-rose-50 hover:text-danger"
                      aria-label="O'chirish"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
        {!loading && visible.length === 0 && (
          <EmptyState icon={ShoppingCart} title="Buyurtmalar yo'q" text="Mijozlar Mini App orqali buyurtma berganda shu yerda ko'rinadi" />
        )}
      </div>

      {agreeing && (
        <AgreePriceModal order={agreeing} usdRate={payment?.usdRate ?? null} onClose={() => setAgreeing(null)} onSaved={onUpdated} />
      )}
      {receiptOf && <ReceiptModal order={receiptOf} onClose={() => setReceiptOf(null)} onDone={onUpdated} />}

      <ConfirmDialog
        open={Boolean(toConfirm)}
        title={toConfirm ? CONFIRM[toConfirm.status].title : ''}
        text={toConfirm && CONFIRM[toConfirm.status].text(toConfirm.order)}
        confirmLabel={toConfirm ? CONFIRM[toConfirm.status].label : ''}
        cancelLabel="Yopish"
        tone={toConfirm?.status === 'bekor' ? 'danger' : 'primary'}
        busy={busy}
        onCancel={() => setToConfirm(null)}
        onConfirm={confirmStatus}
      />

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Buyurtmani o'chirish"
        text={
          toDelete &&
          `#${toDelete.id} buyurtma (${toDelete.user?.name ?? ''}, ${money(toDelete.total)}) butunlay o'chiriladi. Bu amalni qaytarib bo'lmaydi.`
        }
        busy={busy}
        onCancel={() => setToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
