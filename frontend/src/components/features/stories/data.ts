import type { Lang } from '@/lib/i18n';
import type { Tab } from '@/lib/types';

/** Ikki tildagi matn */
export type Text = Record<Lang, string>;

export interface StorySlide {
  image: string;
  tag?: Text;
  title: Text;
  text: Text;
  cta?: { label: Text; tab: Tab; filter?: string };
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
          uz: "Quloqchin, zaryadlagich va g'iloflar — har kuni ishlatiladigan aksessuarlar.",
          ru: 'Наушники, зарядки и чехлы — аксессуары на каждый день.',
        },
        cta: { label: { uz: "Xitlarni ko'rish", ru: 'Смотреть хиты' }, tab: 'catalog', filter: 'bestseller' },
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
        title: { uz: 'ANC simsiz quloqchin', ru: 'Беспроводные наушники с ANC' },
        text: {
          uz: "Shovqinni bostirish, 30 soat ishlash va IPX5 himoya — barchasi bitta g'ilofda.",
          ru: 'Шумоподавление, 30 часов работы и защита IPX5 — всё в одном кейсе.',
        },
        cta: { label: { uz: 'Batafsil', ru: 'Подробнее' }, tab: 'catalog', filter: 'Audio' },
      },
    ],
  },
  {
    id: 'cases',
    title: { uz: "G'iloflar", ru: 'Чехлы' },
    cover: img('1535157412991-2ef801c1748b', 200),
    slides: [
      {
        image: img('1535157412991-2ef801c1748b'),
        tag: { uz: '📱 Tezkor keys', ru: '📱 Быстрый подбор' },
        title: { uz: "G'ilof tanlash — 10 soniyada", ru: 'Подбор чехла — за 10 секунд' },
        text: {
          uz: "Telefon modelingizni yozing — menejerimiz mos g'ilofni topib beradi.",
          ru: 'Напишите модель телефона — менеджер подберёт подходящий чехол.',
        },
        cta: { label: { uz: "G'iloflar", ru: 'Чехлы' }, tab: 'catalog', filter: "G'iloflar" },
      },
    ],
  },
];
