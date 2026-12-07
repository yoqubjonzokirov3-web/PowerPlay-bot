'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { haptic } from '@/hooks/useTelegram';
import { useLang, useT } from '@/store/langStore';
import { useUiStore } from '@/store/uiStore';
import { stories } from './data';
import { markStorySeen } from './StoriesRow';

const SLIDE_MS = 5000;

export default function StoryViewer() {
  const activeStory = useUiStore((s) => s.activeStory);
  const closeStory = useUiStore((s) => s.closeStory);
  return <AnimatePresence>{activeStory !== null && <Viewer key="viewer" startIndex={activeStory} onClose={closeStory} />}</AnimatePresence>;
}

function Viewer({ startIndex, onClose }: { startIndex: number; onClose: () => void }) {
  const t = useT();
  const lang = useLang();
  const setTab = useUiStore((s) => s.setTab);
  const [storyIdx, setStoryIdx] = useState(startIndex);
  const [slideIdx, setSlideIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const paused = useRef(false);
  const pressStart = useRef(0);
  const story = stories[storyIdx];
  const slide = story.slides[slideIdx];

  useEffect(() => markStorySeen(story.id), [story.id]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const next = useCallback(() => {
    setProgress(0);
    if (slideIdx < story.slides.length - 1) return setSlideIdx((i) => i + 1);
    if (storyIdx < stories.length - 1) {
      setStoryIdx((i) => i + 1);
      setSlideIdx(0);
      return;
    }
    onClose();
  }, [slideIdx, storyIdx, story.slides.length, onClose]);

  const prev = useCallback(() => {
    setProgress(0);
    if (slideIdx > 0) return setSlideIdx((i) => i - 1);
    if (storyIdx > 0) {
      setStoryIdx((i) => i - 1);
      setSlideIdx(0);
    }
  }, [slideIdx, storyIdx]);

  const nextRef = useRef(next);
  useEffect(() => {
    nextRef.current = next;
  }, [next]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    const tick = (now: number) => {
      if (!paused.current) elapsed += now - last;
      last = now;
      const p = Math.min(1, elapsed / SLIDE_MS);
      setProgress(p);
      if (p >= 1) return nextRef.current();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [storyIdx, slideIdx]);

  const onTap = (e: MouseEvent<HTMLDivElement>) => {
    if (performance.now() - pressStart.current > 280) return; // uzoq bosish — faqat pauza
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left;
    haptic.select();
    if (x < e.currentTarget.clientWidth / 3) prev();
    else next();
  };

  const runCta = (e: MouseEvent) => {
    e.stopPropagation();
    if (!slide.cta) return;
    onClose();
    setTab(slide.cta.tab, slide.cta.filter ?? null);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] bg-black"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.6 }}
      onDragEnd={(_, info) => info.offset.y > 120 && onClose()}
    >
      <div className="relative mx-auto h-full max-w-[480px] overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={`${storyIdx}-${slideIdx}`}
            src={slide.image}
            alt=""
            draggable={false}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/85" />

        <div
          className="absolute inset-0"
          onClick={onTap}
          onPointerDown={() => {
            paused.current = true;
            pressStart.current = performance.now();
          }}
          onPointerUp={() => (paused.current = false)}
          onPointerLeave={() => (paused.current = false)}
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 px-3" style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}>
          <div className="flex gap-1">
            {story.slides.map((_, i) => (
              <div key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                <div
                  className="h-full rounded-full bg-white"
                  style={{ width: `${i < slideIdx ? 100 : i === slideIdx ? progress * 100 : 0}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2.5">
            <img src={story.cover} alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-white/80" />
            <div className="text-white">
              <p className="text-[14px] font-semibold leading-tight">PowerPlay</p>
              <p className="text-[12px] leading-tight text-white/70">{story.title[lang]}</p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute right-3 z-10 grid h-10 w-10 place-items-center rounded-full text-white"
          style={{ top: 'max(28px, calc(env(safe-area-inset-top) + 16px))' }}
          aria-label={t('common.close')}
        >
          <X size={24} />
        </button>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5" style={{ paddingBottom: 'max(28px, env(safe-area-inset-bottom))' }}>
          <motion.div key={`${storyIdx}-${slideIdx}-t`} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
            {slide.tag && (
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur">{slide.tag[lang]}</span>
            )}
            <h3 className="mt-3 text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">{slide.title[lang]}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">{slide.text[lang]}</p>
            {slide.cta && (
              <button
                onClick={runCta}
                className="pointer-events-auto mt-5 h-[52px] w-full rounded-2xl bg-white text-[15px] font-semibold text-ink active:scale-[0.98]"
              >
                {slide.cta.label[lang]}
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
