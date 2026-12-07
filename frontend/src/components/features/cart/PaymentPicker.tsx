'use client';

import { Banknote, CreditCard, Smartphone, type LucideIcon } from 'lucide-react';
import { haptic } from '@/hooks/useTelegram';
import type { PaymentMethod } from '@/lib/types';

const PAYMENT_ICONS: Record<string, LucideIcon> = { naqd: Banknote, terminal: CreditCard };

interface PaymentPickerProps {
  methods: PaymentMethod[];
  value: string;
  onChange: (id: string) => void;
}

export default function PaymentPicker({ methods, value, onChange }: PaymentPickerProps) {
  return (
    <section className="mt-6 px-4">
      <h2 className="text-[17px] font-bold">To'lov usuli</h2>
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {methods.map((m) => {
          const Icon = PAYMENT_ICONS[m.id] ?? Smartphone;
          const active = value === m.id;
          return (
            <button
              key={m.id}
              onClick={() => {
                haptic.select();
                onChange(m.id);
              }}
              className={`flex min-w-0 flex-col items-center gap-2 rounded-2xl px-1 py-3 transition-all ${
                active ? 'bg-white ring-2 ring-brand' : 'bg-soft ring-1 ring-transparent'
              }`}
            >
              <div className={`grid h-9 w-9 place-items-center rounded-xl ${active ? 'bg-brand text-white' : 'bg-white text-ink/70'}`}>
                <Icon size={18} />
              </div>
              <p className="w-full truncate text-center text-[12.5px] font-semibold">{m.label}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
