'use client';

import { ChevronRight, MapPin, Phone, Wallet, type LucideIcon } from 'lucide-react';
import { haptic, openLink } from '@/hooks/useTelegram';
import { prettyPhone } from '@/lib/utils';
import { useShopStore } from '@/store/shopStore';

/** Do'kon manzili, telefonlar va to'lov turlari */
export default function ShopInfo() {
  const config = useShopStore((s) => s.config);
  if (!config) return null;

  return (
    <div className="overflow-hidden rounded-[24px] bg-soft">
      <button
        onClick={() => {
          haptic.light();
          openLink(config.mapUrl);
        }}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-black/[0.03]"
      >
        <IconBox icon={MapPin} />
        <div className="min-w-0 flex-1">
          <p className="text-[12px] text-muted">Do'kon manzili</p>
          <p className="text-[14.5px] font-semibold">{config.address}</p>
        </div>
        <ChevronRight size={18} className="shrink-0 text-muted" />
      </button>

      {config.phones.map((p) => (
        <a
          key={p}
          href={`tel:${p}`}
          onClick={() => haptic.light()}
          className="flex items-center gap-3 border-t border-line px-4 py-3.5 active:bg-black/[0.03]"
        >
          <IconBox icon={Phone} />
          <div className="min-w-0 flex-1">
            <p className="text-[12px] text-muted">Aloqa uchun</p>
            <p className="text-[14.5px] font-semibold tabular-nums">{prettyPhone(p)}</p>
          </div>
          <ChevronRight size={18} className="shrink-0 text-muted" />
        </a>
      ))}

      <div className="flex items-start gap-3 border-t border-line px-4 py-3.5">
        <IconBox icon={Wallet} />
        <div className="min-w-0 flex-1">
          <p className="text-[12px] text-muted">To'lov turlari</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {config.paymentMethods.map((m) => (
              <span key={m.id} className="rounded-full bg-white px-2.5 py-1 text-[12.5px] font-semibold shadow-sm">
                {m.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function IconBox({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-sm">
      <Icon size={18} strokeWidth={2.2} />
    </div>
  );
}
