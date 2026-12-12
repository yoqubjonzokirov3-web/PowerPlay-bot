'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Check, LoaderCircle } from 'lucide-react';
import ErrorBar from '@/components/ui/ErrorBar';
import PageHeader from '@/components/ui/PageHeader';
import { adminApi } from '@/lib/api';

const groupCard = (s: string) =>
  s
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ');

/** Karta va dollar kursi — mijozga botdagi to'lov xabarida ko'rsatiladi */
export default function PaymentSettingsView() {
  const [card, setCard] = useState('');
  const [holder, setHolder] = useState('');
  const [rate, setRate] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const s = await adminApi.paymentSettings();
      setCard(groupCard(s.cardNumber));
      setHolder(s.cardHolder);
      setRate(s.usdRate === null ? '' : String(s.usdRate));
      setLoaded(true);
      setLoadError('');
    } catch (e) {
      setLoadError((e as Error).message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const edit = (set: (v: string) => void) => (value: string) => {
    set(value);
    setSaved(false);
    setError('');
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await adminApi.savePaymentSettings({
        cardNumber: card.replace(/\D/g, ''),
        cardHolder: holder,
        usdRate: rate ? Number(rate) : null,
      });
      setSaved(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader title="To'lov sozlamalari" subtitle="Mijozga botdagi to'lov xabarida shu karta ko'rsatiladi" />
      <ErrorBar message={loadError} onRetry={load} />

      <form onSubmit={submit} className="mt-6 max-w-[480px] space-y-4 rounded-2xl border border-line p-5">
        <fieldset disabled={!loaded || saving} className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-ink/70">Karta raqami</span>
            <input
              className="input tracking-wider"
              inputMode="numeric"
              autoComplete="off"
              placeholder="0000 0000 0000 0000"
              value={card}
              onChange={(e) => edit(setCard)(groupCard(e.target.value))}
            />
            <span className="mt-1 block text-[12px] text-muted">
              Faqat pul qabul qiladigan karta raqami. Amal qilish muddati, PIN yoki SMS kod hech qachon kerak emas.
            </span>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-ink/70">Karta egasi</span>
            <input className="input" maxLength={60} autoComplete="off" placeholder="Ism Familiya" value={holder} onChange={(e) => edit(setHolder)(e.target.value)} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-ink/70">Dollar kursi, so'm (ixtiyoriy)</span>
            <input
              className="input"
              inputMode="numeric"
              placeholder="1 dollar necha so'm"
              value={rate}
              onChange={(e) => edit(setRate)(e.target.value.replace(/\D/g, '').slice(0, 6))}
            />
            <span className="mt-1 block text-[12px] text-muted">Narx kelishilganda so'mdagi summa shu kurs bo'yicha avtomatik hisoblanadi.</span>
          </label>
        </fieldset>

        {error && <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[13px] font-medium text-rose-600">{error}</p>}

        <div className="flex items-center gap-3">
          <button
            disabled={!loaded || saving}
            className="flex h-10 items-center gap-2 rounded-xl bg-ink px-5 text-[14px] font-semibold text-white disabled:opacity-60"
          >
            {saving && <LoaderCircle size={16} className="animate-spin" />} Saqlash
          </button>
          {saved && (
            <span className="flex items-center gap-1.5 text-[13.5px] font-medium text-emerald-600">
              <Check size={16} /> Saqlandi
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
