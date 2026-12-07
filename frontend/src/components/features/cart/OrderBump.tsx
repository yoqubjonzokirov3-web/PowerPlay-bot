'use client';

import Switch from '@/components/ui/Switch';
import { haptic } from '@/hooks/useTelegram';
import type { OrderBump as OrderBumpType } from '@/lib/types';
import { money } from '@/lib/utils';

interface OrderBumpProps {
  offer: OrderBumpType;
  checked: boolean;
  onChange: (value: boolean) => void;
}

/** Savatchadagi qo'shimcha taklif (kabel) */
export default function OrderBump({ offer, checked, onChange }: OrderBumpProps) {
  return (
    <section className="mt-4 px-4">
      <div
        className={`flex items-center gap-3 rounded-[22px] border-2 border-dashed p-3 transition-colors ${
          checked ? 'border-brand bg-brand-50' : 'border-[#dfe2ea] bg-white'
        }`}
      >
        <img src={offer.imageUrl} alt="" className="h-14 w-14 shrink-0 rounded-2xl object-cover" />
        <div className="min-w-0 flex-1">
          <p className="text-[13.5px] leading-snug">
            Bunga qo'shimcha ravishda <b>{offer.name}</b> ni atigi <b className="text-brand">{money(offer.price)}</b> ga
            qo'shasizmi?
          </p>
        </div>
        <Switch
          checked={checked}
          onChange={(v) => {
            haptic.select();
            onChange(v);
          }}
          label="Qo'shimcha kabel"
        />
      </div>
    </section>
  );
}
