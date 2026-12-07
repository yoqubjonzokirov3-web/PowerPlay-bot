import { prisma } from '../database/connection.js';

const FIELDS = ['imageUrl', 'name', 'description', 'features', 'warranty', 'price', 'category', 'bestseller', 'premium'];

export const toUsd = (value) => Math.round(Number(value) * 100) / 100;

export const serializeProduct = (p) => (p ? { ...p, price: toUsd(p.price) } : p);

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
  if ('features' in data) {
    const list = Array.isArray(data.features) ? data.features : String(data.features ?? '').split('\n');
    data.features = list.map((f) => String(f).trim()).filter(Boolean).slice(0, 12);
  }
  if ('warranty' in data) data.warranty = String(data.warranty ?? '').trim().slice(0, 60) || null;
  if ('price' in data) data.price = toUsd(String(data.price ?? '').replace(',', '.'));
  for (const key of ['bestseller', 'premium']) {
    if (key in data) data[key] = Boolean(data[key]);
  }

  if (!partial || 'name' in data) if (!data.name) errors.push('Nomi kiritilmagan');
  if (!partial || 'imageUrl' in data) if (!/^https?:\/\//i.test(data.imageUrl || '')) errors.push("Rasm URL noto'g'ri");
  if (!partial || 'category' in data) if (!data.category) errors.push('Kategoriya kiritilmagan');
  if (!partial && data.description === undefined) data.description = '';
  if (!partial || 'price' in data) {
    if (!Number.isFinite(data.price) || data.price <= 0 || data.price > 99_999_999) errors.push("Narx noto'g'ri ($)");
  }

  return { data, errors };
}

export const Product = {
  async findAll({ category } = {}) {
    const rows = await prisma.product.findMany({
      where: category ? { category } : undefined,
      orderBy: [{ bestseller: 'desc' }, { createdAt: 'asc' }],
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

  async categories() {
    const rows = await prisma.product.findMany({ distinct: ['category'], select: { category: true }, orderBy: { category: 'asc' } });
    return rows.map((r) => r.category);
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
