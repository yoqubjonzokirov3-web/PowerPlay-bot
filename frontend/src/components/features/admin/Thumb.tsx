'use client';

import { useState } from 'react';
import { ImageOff } from 'lucide-react';

/** Mahsulot rasmi; URL buzuq bo'lsa — belgi */
export default function Thumb({ src, size = 'h-12 w-12' }: { src: string; size?: string }) {
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null);

  if (!src || brokenSrc === src) {
    return (
      <div className={`grid ${size} place-items-center rounded-xl bg-soft text-muted`}>
        <ImageOff size={18} />
      </div>
    );
  }
  return <img src={src} alt="" onError={() => setBrokenSrc(src)} className={`${size} rounded-xl bg-soft object-cover`} />;
}
