'use client';

import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useTelegram } from '@/hooks/useTelegram';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';

export default function Header() {
  const { user } = useTelegram();
  const me = useShopStore((s) => s.me);
  const setTab = useUiStore((s) => s.setTab);
  const { count } = useCart();
  const firstName = user?.first_name || me?.name?.split(' ')[0] || 'Mehmon';

  return (
    <header className="flex items-center justify-between px-4" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
      <div className="flex min-w-0 items-center gap-3">
        {user?.photo_url ? (
          <img src={user.photo_url} alt="" className="h-11 w-11 rounded-full object-cover" />
        ) : (
          <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand to-violet-500 text-[17px] font-bold text-white">
            {firstName[0]?.toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-[12.5px] text-muted">Xush kelibsiz 👋</p>
          <h1 className="truncate text-[19px] font-extrabold tracking-[-0.02em]">Salom, {firstName}!</h1>
        </div>
      </div>
      <button onClick={() => setTab('cart')} className="relative grid h-11 w-11 place-items-center rounded-full bg-soft" aria-label="Savatcha">
        <ShoppingBag size={20} strokeWidth={2} />
        {count > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-danger px-1 text-[10px] font-bold text-white ring-2 ring-white">
            {count}
          </span>
        )}
      </button>
    </header>
  );
}
