'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CircleCheck } from 'lucide-react';
import { useUiStore } from '@/store/uiStore';

export default function Toast() {
  const toast = useUiStore((s) => s.toast);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[70] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ y: -24, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -16, opacity: 0 }}
            className="flex items-center gap-2 rounded-full bg-night px-4 py-2.5 text-[13.5px] font-medium text-white shadow-xl"
          >
            <CircleCheck size={17} className="text-emerald-400" strokeWidth={2.4} />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
