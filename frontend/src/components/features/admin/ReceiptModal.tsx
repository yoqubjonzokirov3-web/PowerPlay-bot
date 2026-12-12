'use client';

import { useEffect, useState } from 'react';
import { Check, ExternalLink, LoaderCircle, X } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { adminApi } from '@/lib/api';
import type { Order, OrderUpdate } from '@/lib/types';
import { money, PAYMENT_LABELS, som } from '@/lib/utils';

interface ReceiptModalProps {
  order: Order;
  onClose: () => void;
  onDone: (result: OrderUpdate) => void;
}

/** Mijoz yuborgan chek. To'lov kutilayotgan bo'lsa — shu yerda tasdiqlanadi yoki qaytariladi */
export default function ReceiptModal({ order, onClose, onDone }: ReceiptModalProps) {
  const [file, setFile] = useState<{ url: string; isPdf: boolean } | null>(null);
  const [busy, setBusy] = useState<'ok' | 'bad' | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let url = '';
    let cancelled = false;
    adminApi
      .receipt(order.id)
      .then((blob) => {
        if (cancelled) return;
        url = URL.createObjectURL(blob);
        setFile({ url, isPdf: blob.type === 'application/pdf' });
      })
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [order.id]);

  const decide = async (ok: boolean) => {
    setBusy(ok ? 'ok' : 'bad');
    setError('');
    try {
      onDone(ok ? await adminApi.setOrderStatus(order.id, 'tolandi') : await adminApi.rejectReceipt(order.id));
    } catch (e) {
      setError((e as Error).message);
      setBusy(null);
    }
  };

  return (
    <Modal open title={`Chek — buyurtma #${order.id}`} onClose={onClose} width="max-w-[460px]">
      <div className="space-y-3 px-6 py-5">
        <div className="flex items-center justify-between rounded-xl bg-soft px-4 py-3 text-[13.5px]">
          <span className="text-ink/70">{PAYMENT_LABELS[order.paymentMethod] ?? 'Karta'}</span>
          <span className="text-right font-bold">
            {money(order.agreedTotal ?? order.total)}
            {order.agreedSom !== null && <span className="block text-[12px] font-medium text-muted">{som(order.agreedSom)}</span>}
          </span>
        </div>

        {!file && !error && <div className="h-64 animate-pulse rounded-xl bg-soft" />}
        {file && !file.isPdf && <img src={file.url} alt="Chek" className="max-h-[52vh] w-full rounded-xl bg-soft object-contain" />}
        {file && (
          <a href={file.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[13px] font-medium text-brand hover:underline">
            {file.isPdf ? 'PDF chekni ochish' : "To'liq hajmda ochish"} <ExternalLink size={13} />
          </a>
        )}
        {error && <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[13px] font-medium text-rose-600">{error}</p>}
        {order.status === 'kelishildi' && (
          <p className="text-[12.5px] leading-snug text-muted">Chek rasmi soxta bo'lishi mumkin: avval bank ilovangizda pul tushganini tekshiring.</p>
        )}
      </div>

      {order.status === 'kelishildi' && (
        <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
          <button
            onClick={() => decide(false)}
            disabled={busy !== null}
            className="flex h-10 items-center gap-2 rounded-xl px-4 text-[14px] font-semibold text-danger hover:bg-rose-50 disabled:opacity-60"
          >
            {busy === 'bad' ? <LoaderCircle size={16} className="animate-spin" /> : <X size={16} />} Pul tushmagan
          </button>
          <button
            onClick={() => decide(true)}
            disabled={busy !== null}
            className="flex h-10 items-center gap-2 rounded-xl bg-emerald-600 px-4 text-[14px] font-semibold text-white disabled:opacity-60"
          >
            {busy === 'ok' ? <LoaderCircle size={16} className="animate-spin" /> : <Check size={16} />} Pul tushdi
          </button>
        </div>
      )}
    </Modal>
  );
}
