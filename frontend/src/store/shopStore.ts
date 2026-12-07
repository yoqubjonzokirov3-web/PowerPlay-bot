import { create } from 'zustand';
import { shopApi } from '@/lib/api';
import type { Me, Order, Product, ShopConfig } from '@/lib/types';
import { useCartStore } from './cartStore';

interface ShopState {
  products: Product[];
  config: ShopConfig | null;
  loading: boolean;
  error: string | null;

  me: Me | null;
  orders: Order[];
  ordersLoading: boolean;

  /** Katalog va do'kon sozlamalarini yuklash */
  load: () => Promise<void>;
  /** Foydalanuvchi va uning buyurtmalarini yuklash (faqat Telegram ichida yoki lokal dev-auth bilan) */
  loadAccount: () => Promise<void>;
}

export const useShopStore = create<ShopState>()((set) => ({
  products: [],
  config: null,
  loading: true,
  error: null,

  me: null,
  orders: [],
  ordersLoading: false,

  load: async () => {
    set({ loading: true, error: null });
    try {
      const [products, config] = await Promise.all([shopApi.products(), shopApi.config()]);
      set({ products, config });
      useCartStore.getState().prune(products.map((p) => p.id));
    } catch (e) {
      set({ error: (e as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  loadAccount: async () => {
    set({ ordersLoading: true });
    try {
      const [me, orders] = await Promise.all([shopApi.me(), shopApi.orders()]);
      set({ me, orders });
    } catch {
      /* Telegram'dan tashqarida ochilgan */
    } finally {
      set({ ordersLoading: false });
    }
  },
}));
