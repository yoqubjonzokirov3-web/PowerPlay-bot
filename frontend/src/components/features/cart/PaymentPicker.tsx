'use client';

import { haptic } from '@/hooks/useTelegram';
import type { PaymentMethod } from '@/lib/types';
import { useT } from '@/store/langStore';
import PaymentLogo from './PaymentLogo';

interface PaymentPickerProps {
  methods: PaymentMethod[];
  value: string;
  onChange: (id: string) => void;
}

export const usePaymentLabel = () => {
  const t = useT();
  return (m: PaymentMethod) => (m.id === 'naqd' ? t('pay.naqd') : m.label);
};

export default function PaymentPicker({ methods, value, onChange }: PaymentPickerProps) {
  const t = useT();
  const label = usePaymentLabel();
  return (
    <section className="mt-6 px-4">
      <h2 className="text-[17px] font-bold">{t('cart.payment')}</h2>
      <div className="mt-3 grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.max(methods.length, 1)}, minmax(0, 1fr))` }}>
        {methods.map((m) => {
          const active = value === m.id;
          return (
            <button
              key={m.id}
              onClick={() => {
                haptic.select();
                onChange(m.id);
              }}
              className={`flex min-w-0 flex-col items-center gap-2 rounded-2xl px-1.5 pb-2.5 pt-2 transition-all ${
                active ? 'bg-white ring-2 ring-brand' : 'bg-soft ring-1 ring-transparent'
              }`}
            >
              <div
                className={`flex h-11 w-full items-center justify-center overflow-hidden rounded-xl px-1.5 ${
                  m.id === 'naqd' ? (active ? 'bg-brand text-white' : 'bg-white text-ink/70') : 'bg-white text-ink/70'
                }`}
              >
                <PaymentLogo id={m.id} className="h-8 w-full object-contain" />
              </div>
              <p className={`w-full truncate text-center text-[12.5px] font-semibold ${active ? 'text-brand' : ''}`}>{label(m)}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
