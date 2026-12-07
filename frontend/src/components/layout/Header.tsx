'use client';

import { useTelegram } from '@/hooks/useTelegram';
import { useT } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import LangSwitch from './LangSwitch';

export default function Header() {
  const t = useT();
  const { user } = useTelegram();
  const me = useShopStore((s) => s.me);
  const firstName = user?.first_name || me?.name?.split(' ')[0] || t('common.guest');

  return (
    <header className="flex items-center justify-between gap-3 px-4" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
      <div className="flex min-w-0 items-center gap-3">
        {user?.photo_url ? (
          <img src={user.photo_url} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
        ) : (
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-violet-500 text-[17px] font-bold text-white">
            {firstName[0]?.toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-[12.5px] text-muted">{t('home.welcome')}</p>
          <h1 className="truncate text-[19px] font-extrabold tracking-[-0.02em]">{t('home.hello', { name: firstName })}</h1>
        </div>
      </div>
      <LangSwitch />
    </header>
  );
}
