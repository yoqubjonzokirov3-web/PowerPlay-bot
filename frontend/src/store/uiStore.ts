import { create } from 'zustand';
import { haptic } from '@/hooks/useTelegram';
import type { Product, Tab } from '@/lib/types';

interface Toast {
  id: number;
  message: string;
}

interface UiState {
  tab: Tab;
  catalogFilter: string;
  activeProduct: Product | null;
  activeStory: number | null;
  toast: Toast | null;

  setTab: (tab: Tab, filter?: string) => void;
  setCatalogFilter: (filter: string) => void;
  openProduct: (product: Product) => void;
  closeProduct: () => void;
  openStory: (index: number) => void;
  closeStory: () => void;
  showToast: (message: string) => void;
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useUiStore = create<UiState>()((set) => ({
  tab: 'home',
  catalogFilter: 'all',
  activeProduct: null,
  activeStory: null,
  toast: null,

  setTab: (tab, filter) => {
    set(filter ? { tab, catalogFilter: filter } : { tab });
    haptic.select();
    window.scrollTo({ top: 0 });
  },
  setCatalogFilter: (catalogFilter) => set({ catalogFilter }),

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
