'use client';

import { useState, type FormEvent } from 'react';
import { LoaderCircle } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { adminApi } from '@/lib/api';
import type { Order, OrderUpdate } from '@/lib/types';
import { money, som as formatSom, toCents } from '@/lib/utils';

interface AgreePriceModalProps {
  order: Order;
  usdRate: number | null;
  onClose: () => void;
  onSaved: (result: OrderUpdate) => void;
}

const num = (s: string) => Number(s.replace(/\s/g, '').replace(',', '.'));
const digits = (s: string) => s.replace(/\D/g, '');

/** Kurs bo'yicha so'm, ming so'mgacha yaxlitlanadi */
const toSom = (usd: number, rate: number | null) => (rate && Number.isFinite(usd) ? Math.round((usd * rate) / 1000) * 1000 : null);

/** Mijoz bilan kelishilgan narxni kiritish — saqlangach mijozga botda to'lov tugmalari boradi */
export default function AgreePriceModal({ order, usdRate, onClose, onSaved }: AgreePriceModalProps) {
  const pickup = order.deliveryType === 'olib_ketish';
  const itemsTotal = order.items.reduce((s, it) => s + toCents(it.price) * it.qty, 0) / 100;
  const catalogDelivery = Math.max(0, (toCents(order.total) - toCents(itemsTotal)) / 100);

  const [price, setPrice] = useState(String(order.agreedTotal !== null ? order.agreedTotal - (order.agreedDelivery ?? 0) : itemsTotal));
  const [delivery, setDelivery] = useState(String(order.agreedDelivery ?? catalogDelivery));
  /** null — kurs bo'yicha avtomatik hisoblanadi */
  const [somInput, setSomInput] = useState<string | null>(order.agreedSom !== null ? String(order.agreedSom) : null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const total = num(price || '0') + (pickup ? 0 : num(delivery || '0'));
  const somValue = somInput ?? String(toSom(total, usdRate) ?? '');

  const changeUsd = (set: (v: string) => void) => (value: string) => {
    set(value);
    if (usdRate) setSomInput(null);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!(num(price) > 0)) return setError('Kelishilgan narxni kiriting');
    if (!pickup && !(num(delivery || '0') >= 0)) return setError("Yetkazib berish narxi noto'g'ri");
    setSaving(true);
    setError('');
    try {
      onSaved(
        await adminApi.agreeOrder(order.id, {
          price: num(price),
          delivery: pickup ? 0 : num(delivery || '0'),
          som: somValue ? Number(somValue) : null,
        }),
      );
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  };

  return (
    <Modal open title={`Kelishilgan narx — #${order.id}`} onClose={onClose} width="max-w-[460px]">
      <form onSubmit={submit}>
        <div className="space-y-4 px-6 py-5">
          <ul className="space-y-1 rounded-xl bg-soft px-4 py-3 text-[13.5px]">
            {order.items.map((it, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span className="min-w-0">
                  {it.name}
                  {it.color && <span className="text-ink/60"> · {it.color}</span>} <span className="text-muted">× {it.qty}</span>
                </span>
                <span className="shrink-0 font-semibold">{money(it.price * it.qty)}</span>
              </li>
            ))}
            <li className="flex justify-between gap-3 border-t border-line pt-1.5 text-muted">
              <span>Katalog narxi{!pickup && ' (yetkazish bilan)'}</span>
              <span className="shrink-0 font-semibold">{money(order.total)}</span>
            </li>
          </ul>

          <div className="grid grid-cols-2 gap-3">
            <label className={pickup ? 'col-span-2' : ''}>
              <span className="mb-1.5 block text-[13px] font-medium text-ink/70">Mahsulotlar narxi, $</span>
              <input className="input" inputMode="decimal" autoFocus value={price} onChange={(e) => changeUsd(setPrice)(e.target.value)} />
            </label>
            {!pickup && (
              <label>
                <span className="mb-1.5 block text-[13px] font-medium text-ink/70">Yetkazib berish, $</span>
                <input className="input" inputMode="decimal" value={delivery} onChange={(e) => changeUsd(setDelivery)(e.target.value)} />
              </label>
            )}
          </div>

          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-ink/70">Jami so'mda (karta orqali to'lov uchun)</span>
            <input
              className="input"
              inputMode="numeric"
              placeholder="Masalan: 1 690 000"
              value={somValue ? formatSom(Number(somValue), '').trim() : ''}
              onChange={(e) => setSomInput(digits(e.target.value).slice(0, 10))}
            />
            <span className="mt-1 block text-[12px] text-muted">
              {usdRate
                ? `Kurs bo'yicha avtomatik: $1 = ${formatSom(usdRate)}. Xohlasangiz o'zgartiring.`
                : "To'lov sozlamalarida dollar kursini kiritsangiz, bu summa avtomatik hisoblanadi."}
            </span>
          </label>

          <div className="flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3">
            <span className="text-[13.5px] font-medium text-ink/70">Mijoz to'laydi</span>
            <span className="text-right">
              <span className="text-[19px] font-extrabold text-brand">{Number.isFinite(total) ? money(total) : '—'}</span>
              {somValue && <span className="block text-[12px] text-muted">{formatSom(Number(somValue))}</span>}
            </span>
          </div>

          {error && <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[13px] font-medium text-rose-600">{error}</p>}
        </div>

        <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
          <button type="button" onClick={onClose} className="h-10 rounded-xl px-4 text-[14px] font-medium text-ink/70 hover:bg-soft">
            Yopish
          </button>
          <button disabled={saving} className="flex h-10 items-center gap-2 rounded-xl bg-ink px-5 text-[14px] font-semibold text-white disabled:opacity-60">
            {saving && <LoaderCircle size={16} className="animate-spin" />}
            Mijozga yuborish
          </button>
        </div>
      </form>
    </Modal>
  );
}
