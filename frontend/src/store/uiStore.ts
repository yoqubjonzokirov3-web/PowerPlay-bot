import { create } from 'zustand';
import { haptic } from '@/hooks/useTelegram';
import type { Product, Tab } from '@/lib/types';

interface Toast {
  id: number;
  message: string;
}

interface UiState {
  tab: Tab;
  /** Katalog: tanlangan kategoriya → brend (null — yuqori daraja) */
  catalogCategory: string | null;
  catalogBrand: string | null;
  activeProduct: Product | null;
  activeStory: number | null;
  toast: Toast | null;

  /** category berilsa — katalog shu kategoriyaning brendlaridan ochiladi */
  setTab: (tab: Tab, category?: string | null) => void;
  openCategory: (category: string | null) => void;
  openBrand: (brand: string | null) => void;
  /** Katalogda bir daraja orqaga: brend → kategoriya → kategoriyalar */
  catalogBack: () => void;
  openProduct: (product: Product) => void;
  closeProduct: () => void;
  openStory: (index: number) => void;
  closeStory: () => void;
  showToast: (message: string) => void;
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useUiStore = create<UiState>()((set, get) => ({
  tab: 'home',
  catalogCategory: null,
  catalogBrand: null,
  activeProduct: null,
  activeStory: null,
  toast: null,

  setTab: (tab, category) => {
    set(category !== undefined ? { tab, catalogCategory: category, catalogBrand: null } : { tab });
    haptic.select();
    window.scrollTo({ top: 0 });
  },
  openCategory: (catalogCategory) => {
    set({ catalogCategory, catalogBrand: null });
    haptic.select();
    window.scrollTo({ top: 0 });
  },
  openBrand: (catalogBrand) => {
    set({ catalogBrand });
    haptic.select();
    window.scrollTo({ top: 0 });
  },
  catalogBack: () => {
    const { catalogBrand, catalogCategory } = get();
    if (catalogBrand) set({ catalogBrand: null });
    else if (catalogCategory) set({ catalogCategory: null });
    haptic.select();
    window.scrollTo({ top: 0 });
  },

  openProduct: (activeProduct) => set({ activeProduct }),
  closeProduct: () => set({ activeProduct: null }),

  openStory: (activeStory) => set({ activeStory }),
  closeStory: () => set({ activeStory: null }),

  showToast: (message) => {
    clearTimeout(toastTimer);
    set({ toast: { message, id: Date.now() } });
    toastTimer = setTimeout(() => set({ toast: null }), 1800);
  },
}));
