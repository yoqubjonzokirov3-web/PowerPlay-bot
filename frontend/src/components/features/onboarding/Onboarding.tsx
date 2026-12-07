'use client';

import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ArrowRight, BadgeCheck, PackageCheck, Search, ShoppingBag, Star, Truck, Zap } from 'lucide-react';
import { haptic } from '@/hooks/useTelegram';

const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=900&q=80&auto=format&fit=crop`;

const SLIDES: { title: string; text: string; visual: ReactNode }[] = [
  {
    title: 'Telefon yoki gadjetlaringizga ishonchli aksessuar izlayapsizmi?',
    text: 'Biz sifatli va zamonaviy aksessuarlarni tez yetkazib beramiz.',
    visual: <ProblemVisual />,
  },
  {
    title: 'Bu qanday ishlaydi?',
    text: '1-2-3 qadamda barchasi tayyor.',
    visual: <StepsVisual />,
  },
  {
    title: '10,000+ odam allaqachon biz bilan.',
    text: "Siz ham bizga qo'shiling?",
    visual: <ProofVisual />,
  },
];

const variants: Variants = {
  enter: (dir: number) => ({ x: dir > 0 ? '60%' : '-60%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-60%' : '60%', opacity: 0 }),
};

export default function Onboarding({ onDone }: { onDone: () => void }) {
  const [[index, dir], setPage] = useState<[number, number]>([0, 0]);
  const last = index === SLIDES.length - 1;
  const slide = SLIDES[index];

  const go = (next: number) => {
    if (next < 0 || next >= SLIDES.length) return;
    haptic.select();
    setPage([next, next > index ? 1 : -1]);
  };

  const finish = () => {
    haptic.success();
    onDone();
  };

  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-[480px] flex-col overflow-hidden bg-white">
      <header className="flex items-center justify-between px-5" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-[10px] bg-brand text-white">
            <Zap size={17} fill="currentColor" strokeWidth={0} />
          </div>
          <span className="text-[16px] font-extrabold tracking-[-0.02em]">PowerPlay</span>
        </div>
        {!last && (
          <button onClick={finish} className="rounded-full px-3 py-1.5 text-[13px] font-medium text-muted">
            O'tkazib yuborish
          </button>
        )}
      </header>

      <div className="relative flex-1">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: { type: 'spring', stiffness: 320, damping: 34 }, opacity: { duration: 0.2 } }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.8}
            onDragEnd={(_, { offset, velocity }) => {
              const swipe = offset.x * Math.abs(velocity.x);
              if (offset.x < -60 || swipe < -8000) go(index + 1);
              else if (offset.x > 60 || swipe > 8000) go(index - 1);
            }}
            className="absolute inset-0 flex touch-pan-y flex-col px-5 pt-4"
          >
            <div className="relative flex flex-1 items-center justify-center">{slide.visual}</div>
            <div className="pb-4 pt-6">
              <h1 className="text-[27px] font-extrabold leading-[1.15] tracking-[-0.025em]">{slide.title}</h1>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{slide.text}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="px-5" style={{ paddingBottom: 'max(20px, env(safe-area-inset-bottom))' }}>
        <div className="mb-5 flex items-center gap-1.5">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => go(i)} aria-label={`Slayd ${i + 1}`} className="py-2">
              <motion.div
                initial={false}
                animate={{ width: i === index ? 26 : 8, backgroundColor: i === index ? '#4f46e5' : '#dfe2ea' }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="h-2 rounded-full"
                style={{ minWidth: 8 }}
              />
            </button>
          ))}
        </div>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => (last ? finish() : go(index + 1))}
          className="flex h-[58px] w-full items-center justify-center gap-2 rounded-[20px] bg-ink text-[17px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(12,14,31,0.6)]"
        >
          {last ? 'Boshla' : 'Keyingi'}
          <ArrowRight size={19} strokeWidth={2.4} />
        </motion.button>
      </footer>
    </div>
  );
}

function ProblemVisual() {
  return (
    <div className="relative h-full max-h-[400px] w-full">
      <div className="absolute inset-0 overflow-hidden rounded-[32px] bg-night">
        <img src={img('1577375729078-820d5283031c')} alt="" className="h-full w-full object-cover opacity-90" draggable={false} />
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
      </div>
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="absolute -left-1 top-6 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-xl"
      >
        <BadgeCheck size={20} className="text-brand" />
        <span className="text-[13px] font-semibold">100% original</span>
      </motion.div>
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="absolute -right-1 bottom-8 flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-xl"
      >
        <div className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
          <Truck size={17} />
        </div>
        <div>
          <p className="text-[13px] font-semibold leading-tight">Tez yetkazish</p>
          <p className="text-[11px] text-muted">Shahar ichida 1 kunda</p>
        </div>
      </motion.div>
    </div>
  );
}

function StepsVisual() {
  const steps = [
    { icon: Search, title: 'Tanlang', text: 'Katalogdan kerakli aksessuarni toping', color: 'bg-brand-50 text-brand' },
    { icon: ShoppingBag, title: "Savatchaga qo'shing", text: 'Bir bosishda — sahifadan chiqmasdan', color: 'bg-amber-50 text-amber-600' },
    { icon: PackageCheck, title: 'Qabul qiling', text: 'Eshigingizgacha yetkazib beramiz', color: 'bg-emerald-50 text-emerald-600' },
  ];
  return (
    <div className="relative w-full">
      <div className="absolute -inset-x-5 -inset-y-6 -z-10 rounded-[40px] bg-[radial-gradient(circle_at_50%_40%,#eef0ff,transparent_70%)]" />
      <div className="space-y-3">
        {steps.map(({ icon: Icon, title, text, color }, i) => (
          <motion.div
            key={title}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.12 + i * 0.12, type: 'spring', stiffness: 260, damping: 26 }}
            className="flex items-center gap-4 rounded-[24px] bg-white p-4 shadow-[0_10px_30px_-14px_rgba(12,14,31,0.25)] ring-1 ring-line"
            style={{ marginLeft: i * 14, marginRight: (2 - i) * 14 }}
          >
            <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${color}`}>
              <Icon size={22} strokeWidth={2.2} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold">{title}</p>
              <p className="text-[12.5px] leading-snug text-muted">{text}</p>
            </div>
            <span className="text-[28px] font-extrabold text-line">{i + 1}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ProofVisual() {
  const people: [string, string][] = [
    ['A', 'bg-brand'],
    ['J', 'bg-amber-500'],
    ['M', 'bg-emerald-500'],
    ['S', 'bg-rose-500'],
    ['D', 'bg-sky-500'],
  ];
  return (
    <div className="relative h-full max-h-[400px] w-full overflow-hidden rounded-[32px] bg-night">
      <img src={img('1628911771814-5d61388efbf7')} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" draggable={false} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(79,70,229,0.55),transparent_65%)]" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <div className="flex -space-x-2.5">
          {people.map(([l, c], i) => (
            <motion.div
              key={l}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 + i * 0.07, type: 'spring', stiffness: 400, damping: 20 }}
              className={`grid h-11 w-11 place-items-center rounded-full text-[15px] font-bold ring-[3px] ring-night ${c}`}
            >
              {l}
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-5 text-[56px] font-extrabold leading-none tracking-[-0.04em]"
        >
          10,000+
        </motion.p>
        <p className="mt-2 text-[14px] text-white/75">mamnun mijozlar</p>
        <div className="mt-5 flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 backdrop-blur">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={16} className="text-amber-400" fill="currentColor" strokeWidth={0} />
          ))}
          <span className="ml-1 text-[14px] font-semibold">4.9</span>
        </div>
      </div>
    </div>
  );
}
