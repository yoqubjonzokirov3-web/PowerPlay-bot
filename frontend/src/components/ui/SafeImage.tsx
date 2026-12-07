'use client';

import { useState, type ReactNode } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Rasm topilmasa (hali yuklanmagan bo'lsa) ko'rsatiladi */
  fallback: ReactNode;
}

/** public/ ichidagi rasm: fayl yo'q bo'lsa — fallback ko'rsatiladi */
export default function SafeImage({ src, alt, className, fallback }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={className}
      onError={() => setFailed(true)}
      // Rasm gidratsiyadan oldin xato bergan bo'lsa ham ushlab qolish
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
    />
  );
}
