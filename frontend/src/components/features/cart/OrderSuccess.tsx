'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { Order } from '@/lib/types';
import { money } from '@/lib/utils';

interface OrderSuccessProps {
  order: Order;
  showHomeButton: boolean;
  onHome: () => void;
}

export default function OrderSuccess({ order, showHomeButton, onHome }: OrderSuccessProps) {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center px-8 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        className="grid h-24 w-24 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_20px_40px_-12px_rgba(16,185,129,0.7)]"
      >
        <motion.span
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 14 }}
        >
          <Check size={46} strokeWidth={3} />
        </motion.span>
      </motion.div>
      <h1 className="mt-7 text-[24px] font-extrabold tracking-[-0.02em]">Buyurtma qabul qilindi!</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        Buyurtma <b className="text-ink">#{order.id}</b> — {money(order.total)}.
        <br />
        Menejerimiz tez orada bog'lanadi 🎧
      </p>
      {showHomeButton && (
        <button onClick={onHome} className="mt-8 h-[52px] rounded-2xl bg-ink px-8 text-[15px] font-semibold text-white">
          Bosh sahifaga
        </button>
      )}
    </div>
  );
}
