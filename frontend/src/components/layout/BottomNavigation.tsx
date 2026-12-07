'use client';

import { motion } from 'framer-motion';
import { House, Info, Search, ShoppingBag, User, type LucideIcon } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import type { TKey } from '@/lib/i18n';
import type { Tab } from '@/lib/types';
import { useT } from '@/store/langStore';
import { useUiStore } from '@/store/uiStore';

const ITEMS: { id: Tab; label: TKey; icon: LucideIcon }[] = [
  { id: 'home', label: 'nav.home', icon: House },
  { id: 'catalog', label: 'nav.catalog', icon: Search },
  { id: 'cart', label: 'nav.cart', icon: ShoppingBag },
  { id: 'info', label: 'nav.info', icon: Info },
  { id: 'profile', label: 'nav.profile', icon: User },
];

export default function BottomNavigation() {
  const t = useT();
  const tab = useUiStore((s) => s.tab);
  const setTab = useUiStore((s) => s.setTab);
  const openCategory = useUiStore((s) => s.openCategory);
  const { count } = useCart();

  const onTap = (id: Tab) => {
    if (id !== tab) return setTab(id);
    // Katalogda turib "Katalog" bosilsa — kategoriyalarga qaytish
    if (id === 'catalog') openCategory(null);
  };

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-40" style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom))' }}>
      <div className="pointer-events-auto mx-auto max-w-[480px] px-4">
        <div className="flex h-[66px] items-stretch rounded-[26px] bg-white px-1 shadow-[0_12px_40px_-12px_rgba(12,14,31,0.28)] ring-1 ring-black/[0.04]">
          {ITEMS.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => onTap(id)}
                className="relative flex min-w-0 flex-1 flex-col items-center justify-end pb-2.5"
                aria-label={t(label)}
              >
                <div className="relative mb-1 grid h-7 w-full place-items-center">
                  {active ? (
                    <motion.div
                      layoutId="nav-bubble"
                      transition={{ type: 'spring', stiffness: 520, damping: 34 }}
                      className="absolute inset-x-0 -top-[30px] mx-auto grid h-[52px] w-[52px] place-items-center rounded-full bg-brand text-white shadow-[0_10px_24px_-6px_rgba(79,70,229,0.65)] ring-[6px] ring-white"
                    >
                      <Icon size={22} strokeWidth={2.2} />
                    </motion.div>
                  ) : (
                    <Icon size={22} strokeWidth={1.9} className="text-muted" />
                  )}
                  {id === 'cart' && count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0.4 }}
                      animate={{ scale: 1 }}
                      className={`absolute z-10 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-danger px-1 text-[10px] font-bold text-white ring-2 ring-white ${
                        active ? 'left-1/2 -top-[34px] ml-3' : 'left-1/2 -top-1 ml-1.5'
                      }`}
                    >
                      {count}
                    </motion.span>
                  )}
                </div>
                <span className={`w-full truncate px-0.5 text-center text-[10.5px] leading-none ${active ? 'font-semibold text-ink' : 'font-medium text-muted'}`}>
                  {t(label)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
