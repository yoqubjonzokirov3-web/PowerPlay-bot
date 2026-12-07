'use client';

import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ArrowRight, BadgeCheck, PackageCheck, Search, ShoppingBag, Star } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { haptic } from '@/hooks/useTelegram';
import type { TKey } from '@/lib/i18n';
import { useT } from '@/store/langStore';

const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=900&q=80&auto=format&fit=crop`;

const SLIDES: { title: TKey; text: TKey; visual: ReactNode }[] = [
  { title: 'ob.s1.title', text: 'ob.s1.text', visual: <ProblemVisual /> },
  { title: 'ob.s2.title', text: 'ob.s2.text', visual: <StepsVisual /> },
  { title: 'ob.s3.title', text: 'ob.s3.text', visual: <ProofVisual /> },
];

const variants: Variants = {
  enter: (dir: number) => ({ x: dir > 0 ? '60%' : '-60%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-60%' : '60%', opacity: 0 }),
};

export default function Onboarding({ onDone }: { onDone: () => void }) {
  const t = useT();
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
          <Logo size={40} radius={10} />
          <span className="text-[16px] font-extrabold tracking-[-0.02em]">PowerPlay</span>
        </div>
        {!last && (
          <button onClick={finish} className="rounded-full px-3 py-1.5 text-[13px] font-medium text-muted">
            {t('ob.skip')}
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
              <h1 className="text-[27px] font-extrabold leading-[1.15] tracking-[-0.025em]">{t(slide.title)}</h1>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{t(slide.text)}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="px-5" style={{ paddingBottom: 'max(20px, env(safe-area-inset-bottom))' }}>
        <div className="mb-5 flex items-center gap-1.5">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => go(i)} aria-label={t('ob.slide', { n: i + 1 })} className="py-2">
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
          {last ? t('ob.start') : t('ob.next')}
          <ArrowRight size={19} strokeWidth={2.4} />
        </motion.button>
      </footer>
    </div>
  );
}

function ProblemVisual() {
  const t = useT();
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
        <span className="text-[13px] font-semibold">{t('ob.s1.original')}</span>
      </motion.div>
    </div>
  );
}

function StepsVisual() {
  const t = useT();
  const steps = [
    { icon: Search, title: t('ob.step1.title'), text: t('ob.step1.text'), color: 'bg-brand-50 text-brand' },
    { icon: ShoppingBag, title: t('ob.step2.title'), text: t('ob.step2.text'), color: 'bg-amber-50 text-amber-600' },
    { icon: PackageCheck, title: t('ob.step3.title'), text: t('ob.step3.text'), color: 'bg-emerald-50 text-emerald-600' },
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
  const t = useT();
  return (
    <div className="relative h-full max-h-[400px] w-full overflow-hidden rounded-[32px] bg-night">
      <img src={img('1628911771814-5d61388efbf7')} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" draggable={false} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(79,70,229,0.55),transparent_65%)]" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <motion.p
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-[56px] font-extrabold leading-none tracking-[-0.04em]"
        >
          10,000+
        </motion.p>
        <p className="mt-2 text-[14px] text-white/75">{t('ob.s3.happy')}</p>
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
