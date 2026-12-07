import { prisma } from '../database/connection.js';

const FIELDS = ['imageUrl', 'name', 'description', 'features', 'warranty', 'price', 'category', 'brand', 'colors', 'bestseller', 'premium'];

const MAX_COLORS = 20;
const PRICE_MAX = 99_999_999;

export const toUsd = (value) => Math.round(Number(value) * 100) / 100;

/** https://... yoki sayt ichidagi yo'l (/products/x.webp) */
export const isImageUrl = (url) => /^(https?:\/\/|\/(?!\/))\S+$/i.test(String(url || ''));

const asColors = (value) => (Array.isArray(value) ? value : []);

export const serializeProduct = (p) => (p ? { ...p, price: toUsd(p.price), colors: asColors(p.colors) } : p);

/** Rang tanlangan bo'lsa — rang narxi, bo'lmasa — mahsulot narxi */
export const priceFor = (product, colorName) => {
  const color = asColors(product.colors).find((c) => c.name === colorName);
  return toUsd(color?.price ?? product.price);
};

function sanitizeColors(raw, errors) {
  const list = Array.isArray(raw) ? raw : [];
  const seen = new Set();
  const colors = [];
  for (const item of list.slice(0, MAX_COLORS)) {
    const name = String(item?.name ?? '').trim().slice(0, 40);
    if (!name || seen.has(name.toLowerCase())) continue;
    seen.add(name.toLowerCase());

    const color = { name, hex: /^#[0-9a-f]{6}$/i.test(item?.hex ?? '') ? item.hex.toLowerCase() : '#cccccc' };

    const imageUrl = String(item?.imageUrl ?? '').trim();
    if (imageUrl) {
      if (isImageUrl(imageUrl)) color.imageUrl = imageUrl;
      else errors.push(`"${name}" rangining rasm URL'i noto'g'ri`);
    }

    const rawPrice = item?.price;
    if (rawPrice !== undefined && rawPrice !== null && String(rawPrice).trim() !== '') {
      const price = toUsd(String(rawPrice).replace(',', '.'));
      if (Number.isFinite(price) && price > 0 && price <= PRICE_MAX) color.price = price;
      else errors.push(`"${name}" rangining narxi noto'g'ri`);
    }
    colors.push(color);
  }
  return colors;
}

export function sanitizeProduct(input, { partial = false } = {}) {
  const data = {};
  const errors = [];

  for (const key of FIELDS) {
    if (key in input) data[key] = input[key];
  }

  if ('name' in data) data.name = String(data.name ?? '').trim();
  if ('imageUrl' in data) data.imageUrl = String(data.imageUrl ?? '').trim();
  if ('description' in data) data.description = String(data.description ?? '').trim();
  if ('category' in data) data.category = String(data.category ?? '').trim();
  if ('brand' in data) data.brand = String(data.brand ?? '').trim().slice(0, 60);
  if ('features' in data) {
    const list = Array.isArray(data.features) ? data.features : String(data.features ?? '').split('\n');
    data.features = list.map((f) => String(f).trim()).filter(Boolean).slice(0, 12);
  }
  if ('colors' in data) data.colors = sanitizeColors(data.colors, errors);
  if ('warranty' in data) data.warranty = String(data.warranty ?? '').trim().slice(0, 60) || null;
  if ('price' in data) data.price = toUsd(String(data.price ?? '').replace(',', '.'));
  for (const key of ['bestseller', 'premium']) {
    if (key in data) data[key] = Boolean(data[key]);
  }

  if (!partial || 'name' in data) if (!data.name) errors.push('Nomi kiritilmagan');
  if (!partial || 'imageUrl' in data) if (!isImageUrl(data.imageUrl)) errors.push("Rasm URL noto'g'ri");
  if (!partial || 'category' in data) if (!data.category) errors.push('Kategoriya kiritilmagan');
  if (!partial && data.description === undefined) data.description = '';
  if (!partial || 'price' in data) {
    if (!Number.isFinite(data.price) || data.price <= 0 || data.price > PRICE_MAX) errors.push("Narx noto'g'ri ($)");
  }

  return { data, errors };
}

export const Product = {
  async findAll({ category } = {}) {
    const rows = await prisma.product.findMany({
      where: category ? { category } : undefined,
      orderBy: { id: 'asc' },
    });
    return rows.map(serializeProduct);
  },

  async findById(id) {
    return serializeProduct(await prisma.product.findUnique({ where: { id: Number(id) } }));
  },

  async findByIds(ids) {
    const rows = await prisma.product.findMany({ where: { id: { in: ids.map(Number) } } });
    return rows.map(serializeProduct);
  },

  /** Kategoriyalar — katalogdagi tartibda (birinchi qo'shilgan mahsulot bo'yicha) */
  async categories() {
    const rows = await prisma.product.findMany({ select: { category: true }, orderBy: { id: 'asc' } });
    return [...new Set(rows.map((r) => r.category))];
  },

  async create(data) {
    return serializeProduct(await prisma.product.create({ data }));
  },

  async update(id, data) {
    return serializeProduct(await prisma.product.update({ where: { id: Number(id) }, data }));
  },

  remove(id) {
    return prisma.product.delete({ where: { id: Number(id) } });
  },
};
