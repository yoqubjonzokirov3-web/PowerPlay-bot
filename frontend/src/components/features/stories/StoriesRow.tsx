'use client';

import { useEffect, useState } from 'react';
import { storage } from '@/lib/utils';
import { useLang } from '@/store/langStore';
import { useUiStore } from '@/store/uiStore';
import { stories } from './data';

export const SEEN_KEY = 'pp_seen_stories';
export const SEEN_EVENT = 'pp:stories-seen';

export function markStorySeen(id: string) {
  const seen = storage.get<string[]>(SEEN_KEY, []);
  if (seen.includes(id)) return;
  storage.set(SEEN_KEY, [...seen, id]);
  window.dispatchEvent(new Event(SEEN_EVENT));
}

export default function StoriesRow() {
  const lang = useLang();
  const openStory = useUiStore((s) => s.openStory);
  const [seen, setSeen] = useState<string[]>(() => storage.get<string[]>(SEEN_KEY, []));

  useEffect(() => {
    const sync = () => setSeen(storage.get<string[]>(SEEN_KEY, []));
    window.addEventListener(SEEN_EVENT, sync);
    return () => window.removeEventListener(SEEN_EVENT, sync);
  }, []);

  return (
    <div className="no-scrollbar -mx-4 flex gap-3.5 overflow-x-auto px-4 pb-1 pt-1">
      {stories.map((s, i) => {
        const isSeen = seen.includes(s.id);
        return (
          <button key={s.id} onClick={() => openStory(i)} className="flex w-[68px] shrink-0 flex-col items-center gap-1.5">
            <div
              className={`rounded-full p-[2.5px] ${
                isSeen ? 'bg-line' : 'bg-[conic-gradient(from_200deg,#4f46e5,#a855f7,#ef233c,#f59e0b,#4f46e5)]'
              }`}
            >
              <div className="rounded-full bg-white p-[2.5px]">
                <img src={s.cover} alt={s.title[lang]} className="h-[58px] w-[58px] rounded-full object-cover" loading="lazy" />
              </div>
            </div>
            <span className={`w-full truncate text-center text-[11.5px] ${isSeen ? 'text-muted' : 'font-medium'}`}>{s.title[lang]}</span>
          </button>
        );
      })}
    </div>
  );
}
