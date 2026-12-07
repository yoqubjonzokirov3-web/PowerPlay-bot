import type { Lang } from '@/lib/i18n';
import type { Tab } from '@/lib/types';

/** Ikki tildagi matn */
export type Text = Record<Lang, string>;

export interface StorySlide {
  image: string;
  tag?: Text;
  title: Text;
  text: Text;
  /** filter — katalogda ochiladigan kategoriya (null — barcha kategoriyalar) */
  cta?: { label: Text; tab: Tab; filter?: string | null };
}

export interface Story {
  id: string;
  title: Text;
  cover: string;
  slides: StorySlide[];
}

const img = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

// Story'lar: xitlar, yangiliklar va tezkor keyslar
export const stories: Story[] = [
  {
    id: 'hits',
    title: { uz: 'Xitlar', ru: 'Хиты' },
    cover: img('1759820940967-5c865db93c0b', 200),
    slides: [
      {
        image: img('1759820940967-5c865db93c0b'),
        tag: { uz: "🔥 Eng ko'p sotilganlar", ru: '🔥 Хиты продаж' },
        title: { uz: "Mijozlar eng ko'p tanlaydi", ru: 'Выбор покупателей' },
        text: {
          uz: 'Quloqchin, smart soat, kolonka va powerbanklar — har kuni ishlatiladigan aksessuarlar.',
          ru: 'Наушники, смарт-часы, колонки и пауэрбанки — аксессуары на каждый день.',
        },
        cta: { label: { uz: 'Katalogni ochish', ru: 'Открыть каталог' }, tab: 'catalog', filter: null },
      },
    ],
  },
  {
    id: 'new',
    title: { uz: 'Yangi', ru: 'Новинки' },
    cover: img('1783890848515-c0dc28b25ef2', 200),
    slides: [
      {
        image: img('1783890848515-c0dc28b25ef2'),
        tag: { uz: '✨ Yangi keldi', ru: '✨ Новое поступление' },
        title: { uz: 'Yangi simsiz quloqchinlar', ru: 'Новые беспроводные наушники' },
        text: {
          uz: 'Samsung Galaxy Buds4, Huawei FreeBuds Pro 5, Sony WF-1000XM6 va boshqalar.',
          ru: 'Samsung Galaxy Buds4, Huawei FreeBuds Pro 5, Sony WF-1000XM6 и другие.',
        },
        cta: { label: { uz: "Ko'rish", ru: 'Смотреть' }, tab: 'catalog', filter: 'Quloqchinlar' },
      },
    ],
  },
  {
    id: 'watches',
    title: { uz: 'Smart soatlar', ru: 'Смарт-часы' },
    cover: '/products/huawei-watch-gt-6-46-black.webp',
    slides: [
      {
        image: '/products/huawei-watch-gt-6-46-black.webp',
        tag: { uz: '⌚️ Smart soatlar', ru: '⌚️ Смарт-часы' },
        title: { uz: 'Huawei, Samsung, Amazfit, Xiaomi', ru: 'Huawei, Samsung, Amazfit, Xiaomi' },
        text: {
          uz: "Barcha brendlar bir joyda — rangini tanlang va buyurtma bering.",
          ru: 'Все бренды в одном месте — выберите цвет и оформите заказ.',
        },
        cta: { label: { uz: 'Smart soatlar', ru: 'Смарт-часы' }, tab: 'catalog', filter: 'Smart soatlar' },
      },
    ],
  },
];
