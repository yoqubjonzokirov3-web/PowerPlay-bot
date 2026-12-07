import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartLine, Product } from '@/lib/types';

const MAX_QTY = 99;

/** Bir mahsulotning har bir rangi — savatchada alohida qator */
const same = (l: CartLine, productId: number, color: string | null) => l.productId === productId && (l.color ?? null) === color;

interface CartState {
  lines: CartLine[];
  add: (productId: number, qty?: number, color?: string | null) => void;
  setQty: (productId: number, color: string | null, qty: number) => void;
  /** Katalogda yo'q mahsulot va ranglarni savatchadan olib tashlash */
  prune: (products: Product[]) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],

      add: (productId, qty = 1, color = null) =>
        set((s) => {
          const found = s.lines.find((l) => same(l, productId, color));
          return {
            lines: found
              ? s.lines.map((l) => (same(l, productId, color) ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
              : [...s.lines, { productId, color, qty: Math.min(MAX_QTY, qty) }],
          };
        }),

      setQty: (productId, color, qty) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => !same(l, productId, color))
              : s.lines.map((l) => (same(l, productId, color) ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
        })),

      prune: (products) =>
        set((s) => {
          const byId = new Map(products.map((p) => [p.id, p]));
          const lines = s.lines.flatMap((l): CartLine[] => {
            const p = byId.get(l.productId);
            if (!p) return [];
            if (!p.colors.length) return [{ ...l, color: null }];
            // Rang tanlanmagan eski qator — birinchi rang; o'chirilgan rang — qator olib tashlanadi
            if (!l.color) return [{ ...l, color: p.colors[0].name }];
            return p.colors.some((c) => c.name === l.color) ? [l] : [];
          });
          const changed = lines.length !== s.lines.length || lines.some((l, i) => l.color !== s.lines[i].color);
          return changed ? { lines } : s;
        }),

      clear: () => set({ lines: [] }),
    }),
    {
      name: 'pp-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: ({ lines }) => ({ lines }),
    },
  ),
);
