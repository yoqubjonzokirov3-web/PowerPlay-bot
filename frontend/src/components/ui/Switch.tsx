'use client';

import { motion } from 'framer-motion';

interface SwitchProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}

export default function Switch({ checked, onChange, label }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-[30px] w-[52px] shrink-0 rounded-full transition-colors duration-200 ${checked ? 'bg-brand' : 'bg-[#dfe2ea]'}`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 700, damping: 36 }}
        className={`absolute top-[3px] h-6 w-6 rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.18)] ${checked ? 'right-[3px]' : 'left-[3px]'}`}
      />
    </button>
  );
}
