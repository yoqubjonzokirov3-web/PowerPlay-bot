import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartLine } from '@/lib/types';

const MAX_QTY = 99;

interface CartState {
  lines: CartLine[];
  /** Order bump (qo'shimcha USB-C kabel) yoqilganmi */
  bump: boolean;
  add: (productId: number, qty?: number) => void;
  setQty: (productId: number, qty: number) => void;
  setBump: (value: boolean) => void;
  /** Katalogda yo'q mahsulotlarni savatchadan olib tashlash */
  prune: (availableIds: number[]) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      bump: false,

      add: (productId, qty = 1) =>
        set((s) => {
          const found = s.lines.find((l) => l.productId === productId);
          return {
            lines: found
              ? s.lines.map((l) => (l.productId === productId ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
              : [...s.lines, { productId, qty: Math.min(MAX_QTY, qty) }],
          };
        }),

      setQty: (productId, qty) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => l.productId !== productId)
              : s.lines.map((l) => (l.productId === productId ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
        })),

      setBump: (bump) => set({ bump }),

      prune: (availableIds) =>
        set((s) => {
          const ids = new Set(availableIds);
          const lines = s.lines.filter((l) => ids.has(l.productId));
          return lines.length === s.lines.length ? s : { lines };
        }),

      clear: () => set({ lines: [], bump: false }),
    }),
    {
      name: 'pp-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: ({ lines, bump }) => ({ lines, bump }),
    },
  ),
);
