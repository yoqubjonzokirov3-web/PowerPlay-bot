import { categoryLabel, colorLabel } from './i18n';
import type { Product, ProductColor } from './types';

/** Rang bo'yicha rasm va narx */
export const colorImage = (p: Product, color?: ProductColor | null) => color?.imageUrl || p.imageUrl;
export const colorPrice = (p: Product, color?: ProductColor | null) => color?.price ?? p.price;
export const findColor = (p: Product, name?: string | null) => (name ? p.colors.find((c) => c.name === name) : undefined) ?? null;

/** Ranglar narxi turlicha bo'lsa — "…dan" deb ko'rsatiladi */
export const hasPriceRange = (p: Product) => p.colors.some((c) => c.price !== undefined && c.price !== p.price);

/** Premium belgisi — narxi shu summadan (USD) boshlanadigan mahsulotlarda */
export const PREMIUM_FROM = 300;
export const isPremium = (p: Product) => p.price >= PREMIUM_FROM;

export interface Group {
  name: string;
  count: number;
  image: string;
  brands: number;
}

/** Mahsulotlarni maydon bo'yicha guruhlash (katalogdagi tartibda) */
export function groupBy(products: Product[], key: 'category' | 'brand'): Group[] {
  const map = new Map<string, { products: Product[]; brands: Set<string> }>();
  for (const p of products) {
    const name = p[key] || '—';
    const g = map.get(name) ?? { products: [], brands: new Set<string>() };
    g.products.push(p);
    g.brands.add(p.brand || '—');
    map.set(name, g);
  }
  return [...map.entries()].map(([name, g]) => ({
    name,
    count: g.products.length,
    image: (g.products.find((p) => p.bestseller) ?? g.products[0]).imageUrl,
    brands: g.brands.size,
  }));
}

/** Xitlar oldinda, qolgani katalog tartibida */
export const sortForShelf = (list: Product[]) => [...list].sort((a, b) => Number(b.bestseller) - Number(a.bestseller));

const squash = (s: string) => s.replace(/[\s\-_.,/]+/g, '');

/** Qidiruv: har bir so'z alohida, bo'sh joy va chiziqchalarsiz ("buds 4" = "Buds4"), uz va ru nomlari bilan */
export const matchesQuery = (p: Product, q: string) => {
  const hay = [p.name, p.brand, p.category, categoryLabel(p.category, 'ru'), ...p.colors.flatMap((c) => [c.name, colorLabel(c.name, 'ru')])]
    .join(' ')
    .toLowerCase();
  const flat = squash(hay);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  return words.every((w) => hay.includes(w)) || flat.includes(squash(q.toLowerCase()));
};
