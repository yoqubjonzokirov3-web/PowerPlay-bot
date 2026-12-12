'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CreditCard, LogOut, Package, ShoppingCart } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { adminAuth, LOGOUT_EVENT } from '@/lib/api';
import LoginForm from './LoginForm';

const NAV = [
  { href: '/admin', label: 'Buyurtmalar', icon: ShoppingCart },
  { href: '/admin/products', label: 'Mahsulotlar', icon: Package },
  { href: '/admin/settings', label: "To'lov", icon: CreditCard },
];

/** Admin panel: token bo'lmasa — login, bo'lsa — sidebar + sahifa */
export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    setAuthed(Boolean(adminAuth.token));
    const onLogout = () => setAuthed(false);
    window.addEventListener(LOGOUT_EVENT, onLogout);
    return () => window.removeEventListener(LOGOUT_EVENT, onLogout);
  }, []);

  if (authed === null) return null;
  if (!authed) return <LoginForm onLogin={() => setAuthed(true)} />;

  const logout = () => {
    adminAuth.clear();
    setAuthed(false);
  };

  return (
    <div className="min-h-screen bg-white md:flex">
      <aside className="border-b border-line bg-white md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:border-b-0 md:border-r">
        <div className="flex items-center justify-between px-5 py-4 md:py-6">
          <div className="flex items-center gap-2.5">
            <Logo size={40} radius={12} className="bg-white ring-1 ring-line" />
            <div className="leading-tight">
              <p className="text-[15px] font-extrabold tracking-[-0.02em]">PowerPlay</p>
              <p className="text-[11.5px] text-muted">Admin panel</p>
            </div>
          </div>
          <button onClick={logout} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-soft md:hidden" aria-label="Chiqish">
            <LogOut size={18} />
          </button>
        </div>

        <nav className="flex gap-1 px-3 pb-3 md:flex-1 md:flex-col md:pb-0">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors ${
                  active ? 'bg-ink text-white' : 'text-ink/70 hover:bg-soft'
                }`}
              >
                <Icon size={18} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden p-3 md:block">
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-ink/60 hover:bg-soft">
            <LogOut size={18} /> Chiqish
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
    </div>
  );
}
