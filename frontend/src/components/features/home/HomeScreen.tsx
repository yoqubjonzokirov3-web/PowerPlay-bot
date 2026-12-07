'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, MapPin, Phone, Truck, type LucideIcon } from 'lucide-react';
import Header from '@/components/layout/Header';
import ProductCard, { ProductCardSkeleton } from '@/components/features/product/ProductCard';
import StoriesRow from '@/components/features/stories/StoriesRow';
import { haptic, openLink } from '@/hooks/useTelegram';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';

const HERO_IMG = 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=900&q=80&auto=format&fit=crop';

interface Tile {
  icon: LucideIcon;
  label: string;
  href?: string;
  onClick?: () => void;
}

export default function HomeScreen() {
  const products = useShopStore((s) => s.products);
  const loading = useShopStore((s) => s.loading);
  const config = useShopStore((s) => s.config);
  const setTab = useUiStore((s) => s.setTab);

  const popular = [...products].sort((a, b) => Number(b.bestseller) - Number(a.bestseller)).slice(0, 8);

  const tiles: Tile[] = [
    { icon: Truck, label: 'Yetkazib berish' },
    {
      icon: MapPin,
      label: config?.address?.replace(/\s*do'kon$/i, '') || "Do'kon manzili",
      onClick: config?.mapUrl ? () => openLink(config.mapUrl) : undefined,
    },
    { icon: Phone, label: "Qo'ng'iroq qilish", href: config?.phones[0] ? `tel:${config.phones[0]}` : undefined },
  ];

  return (
    <div className="pb-nav">
      <Header />

      <section className="mt-4 px-4">
        <StoriesRow />
      </section>

      <section className="mt-4 px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-[228px] overflow-hidden rounded-[28px] bg-night"
        >
          <img src={HERO_IMG} alt="" className="absolute inset-y-0 right-0 h-full w-[68%] object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-transparent" />
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand/45 blur-3xl" />
          <div className="absolute -bottom-20 right-4 h-44 w-44 rounded-full bg-violet-500/30 blur-3xl" />

          <div className="relative flex h-full flex-col justify-between p-5">
            <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-[11.5px] font-semibold text-white/90 ring-1 ring-white/15 backdrop-blur">
              ✦ Yangi kolleksiya
            </span>
            <div>
              <h2 className="max-w-[210px] text-[26px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                Yangi aksessuar tanlash
              </h2>
              <p className="mt-1.5 text-[13px] text-white/70">Original aksessuarlar · Tez yetkazish</p>
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setTab('catalog', 'all')}
                className="mt-4 flex h-11 items-center gap-2 rounded-full bg-white pl-5 pr-2 text-[14px] font-semibold text-ink"
              >
                Tanlash
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white">
                  <ArrowRight size={16} strokeWidth={2.5} />
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mt-3 grid grid-cols-3 gap-2 px-4">
        {tiles.map(({ icon: Icon, label, onClick, href }) => {
          const className =
            'flex flex-col items-center gap-1.5 rounded-2xl bg-soft px-2 py-3 transition-transform active:scale-[0.97]';
          const content = (
            <>
              <Icon size={19} className="text-brand" strokeWidth={2.2} />
              <span className="text-center text-[11.5px] font-semibold leading-tight">{label}</span>
            </>
          );
          if (href)
            return (
              <a key={label} href={href} onClick={() => haptic.light()} className={className}>
                {content}
              </a>
            );
          if (onClick)
            return (
              <button
                key={label}
                onClick={() => {
                  haptic.light();
                  onClick();
                }}
                className={className}
              >
                {content}
              </button>
            );
          return (
            <div key={label} className={className}>
              {content}
            </div>
          );
        })}
      </section>

      <section className="mt-7">
        <div className="flex items-center justify-between px-4">
          <h2 className="text-[19px] font-extrabold tracking-[-0.02em]">Ommabop aksessuarlar</h2>
          <button onClick={() => setTab('catalog', 'all')} className="flex items-center text-[13px] font-semibold text-brand">
            Barchasi <ChevronRight size={16} />
          </button>
        </div>
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-4 pb-2">
          {loading
            ? [0, 1, 2].map((i) => <ProductCardSkeleton key={i} compact />)
            : popular.map((p) => <ProductCard key={p.id} product={p} compact />)}
        </div>
      </section>
    </div>
  );
}
