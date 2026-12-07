import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { cloudGet, cloudSet } from '@/hooks/useTelegram';
import type { SavedAddress } from '@/lib/types';

/** Telegram CloudStorage qiymati 4096 belgigacha — shuning uchun manzillar soni va uzunligi cheklanadi */
const MAX_ADDRESSES = 8;
const MAX_TEXT = 200;
const CLOUD_KEY = 'pp_addresses';

type NewAddress = Omit<SavedAddress, 'id'>;

interface AddressState {
  addresses: SavedAddress[];
  /** Manzil qo'shadi (bir xil manzil bo'lsa — yuqoriga ko'taradi). Qo'shilgan manzilni qaytaradi */
  add: (address: NewAddress) => SavedAddress | null;
  remove: (id: string) => void;
  /** Telegram CloudStorage'dan yuklash (boshqa qurilmada saqlanganlar ham ko'rinadi) */
  syncFromCloud: () => Promise<void>;
}

const round = (n: number | null) => (n === null ? null : Math.round(n * 1e6) / 1e6);
const sameAddress = (a: NewAddress, b: NewAddress) =>
  a.address.trim().toLowerCase() === b.address.trim().toLowerCase() &&
  (a.address.trim() ? true : a.lat === b.lat && a.lng === b.lng);

const pushToCloud = (addresses: SavedAddress[]) => cloudSet(CLOUD_KEY, JSON.stringify(addresses));

export const useAddressStore = create<AddressState>()(
  persist(
    (set, get) => ({
      addresses: [],

      add: (input) => {
        const clean: NewAddress = {
          label: input.label.trim().slice(0, 40),
          address: input.address.trim().slice(0, MAX_TEXT),
          lat: round(input.lat),
          lng: round(input.lng),
        };
        if (!clean.address && clean.lat === null) return null;

        const rest = get().addresses.filter((a) => !sameAddress(a, clean));
        const existing = get().addresses.find((a) => sameAddress(a, clean));
        const saved: SavedAddress = {
          ...clean,
          id: existing?.id ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
          label: clean.label || existing?.label || '',
          lat: clean.lat ?? existing?.lat ?? null,
          lng: clean.lng ?? existing?.lng ?? null,
        };
        const addresses = [saved, ...rest].slice(0, MAX_ADDRESSES);
        set({ addresses });
        pushToCloud(addresses);
        return saved;
      },

      remove: (id) => {
        const addresses = get().addresses.filter((a) => a.id !== id);
        set({ addresses });
        pushToCloud(addresses);
      },

      syncFromCloud: async () => {
        const raw = await cloudGet(CLOUD_KEY);
        if (!raw) {
          // Bulutda hali yo'q — lokal manzillarni yuklab qo'yamiz
          if (get().addresses.length) pushToCloud(get().addresses);
          return;
        }
        try {
          const cloud = JSON.parse(raw) as SavedAddress[];
          if (Array.isArray(cloud)) set({ addresses: cloud.slice(0, MAX_ADDRESSES) });
        } catch {
          /* buzilgan qiymat — e'tiborsiz */
        }
      },
    }),
    {
      name: 'pp-addresses',
      storage: createJSONStorage(() => localStorage),
      partialize: ({ addresses }) => ({ addresses }),
    },
  ),
);
