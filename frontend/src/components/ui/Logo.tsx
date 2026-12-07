'use client';

import { Zap } from 'lucide-react';
import SafeImage from './SafeImage';

/** Do'kon logotipi: frontend/public/images/logo.png */
export const LOGO_SRC = '/images/logo.png';

interface LogoProps {
  size?: number;
  /** Burchak radiusi, px */
  radius?: number;
  className?: string;
}

export default function Logo({ size = 32, radius = 10, className = '' }: LogoProps) {
  const style = { width: size, height: size, borderRadius: radius };
  return (
    <span className={`inline-block shrink-0 overflow-hidden ${className}`} style={style}>
      <SafeImage
        src={LOGO_SRC}
        alt="Logo"
        className="h-full w-full object-contain"
        fallback={
          <span className="grid h-full w-full place-items-center bg-brand text-white">
            <Zap size={Math.round(size * 0.53)} fill="currentColor" strokeWidth={0} />
          </span>
        }
      />
    </span>
  );
}
