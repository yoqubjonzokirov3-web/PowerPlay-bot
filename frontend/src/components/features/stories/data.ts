import type { Tab } from '@/lib/types';

export interface StorySlide {
  image: string;
  tag?: string;
  title: string;
  text: string;
  cta?: { label: string; tab: Tab; filter?: string };
}

export interface Story {
  id: string;
  title: string;
  cover: string;
  slides: StorySlide[];
}

const img = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

// Story'lar: yangiliklar, tezkor keyslar va mijozlar sharhlari.
// Sharhlar — namuna matnlar: do'koningizning haqiqiy mijoz sharhlari bilan almashtiring.
export const stories: Story[] = [
  {
    id: 'hits',
    title: 'Xitlar',
    cover: img('1759820940967-5c865db93c0b', 200),
    slides: [
      {
        image: img('1759820940967-5c865db93c0b'),
        tag: "🔥 Eng ko'p sotilganlar",
        title: "Mijozlar eng ko'p tanlaydi",
        text: "Quloqchin, zaryadlagich va g'iloflar — har kuni ishlatiladigan aksessuarlar.",
        cta: { label: "Xitlarni ko'rish", tab: 'catalog', filter: 'bestseller' },
      },
      {
        image: img('1605000977407-2771f2f8e908'),
        tag: "🎁 Qulay qo'shimcha",
        title: 'USB-C kabel — savatchada',
        text: "Har qanday buyurtmaga USB-C kabelni bir bosishda qo'shishingiz mumkin.",
        cta: { label: 'Savatchaga', tab: 'cart' },
      },
    ],
  },
  {
    id: 'new',
    title: 'Yangi',
    cover: img('1783890848515-c0dc28b25ef2', 200),
    slides: [
      {
        image: img('1783890848515-c0dc28b25ef2'),
        tag: '✨ Yangi keldi',
        title: 'ANC simsiz quloqchin',
        text: "Shovqinni bostirish, 30 soat ishlash va IPX5 himoya — barchasi bitta g'ilofda.",
        cta: { label: 'Batafsil', tab: 'catalog', filter: 'Audio' },
      },
    ],
  },
  {
    id: 'reviews',
    title: 'Sharhlar',
    cover: img('1783743962099-2944190bae0e', 200),
    slides: [
      {
        image: img('1783743962099-2944190bae0e'),
        tag: '★★★★★ Mijoz sharhi',
        title: '“Ertasiga yetkazishdi!”',
        text: "Quloqchin ovozi zo'r, kechqurun buyurtma berdim — ertalab qo'limda edi. — Aziza, Toshkent",
      },
      {
        image: img('1628911771814-5d61388efbf7'),
        tag: '★★★★★ Mijoz sharhi',
        title: '“Powerbank — topilma”',
        text: "MagSafe magniti juda mahkam, safarda telefon umuman o'chmadi. — Javohir, Samarqand",
      },
    ],
  },
  {
    id: 'cases',
    title: "G'iloflar",
    cover: img('1535157412991-2ef801c1748b', 200),
    slides: [
      {
        image: img('1535157412991-2ef801c1748b'),
        tag: '📱 Tezkor keys',
        title: "G'ilof tanlash — 10 soniyada",
        text: "Telefon modelingizni yozing — menejerimiz mos g'ilofni topib beradi.",
        cta: { label: "G'iloflar", tab: 'catalog', filter: "G'iloflar" },
      },
    ],
  },
  {
    id: 'delivery',
    title: 'Yetkazish',
    cover: img('1760708825913-65a50b3dc39b', 200),
    slides: [
      {
        image: img('1760708825913-65a50b3dc39b'),
        tag: '🚚 Tez yetkazish',
        title: 'Shahar ichida — 1 kunda',
        text: "Buyurtma berganingizdan so'ng menejerimiz qo'ng'iroq qiladi va vaqtni kelishadi.",
        cta: { label: 'Xarid qilish', tab: 'catalog', filter: 'all' },
      },
    ],
  },
];
