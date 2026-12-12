// Katalogdagi narx, kategoriya va matnlarni bazaga yozadi. Mahsulot nomi bo'yicha topadi va FAQAT
// kategoriya, tavsif, xususiyatlar va narxlarni (ranglar narxi bilan) yangilaydi. Hech narsa o'chirilmaydi.
// Ruscha matnlarni frontend/src/lib/catalog-ru.json ga ham yozadi — Mini App tarjimani shundan oladi.
//   npm run db:sync-catalog                 — o'zgarishlarni yozadi
//   npm run db:sync-catalog -- --dry        — bazaga yozmaydi, faqat nima o'zgarishini ko'rsatadi
//   npm run db:sync-catalog -- --no-price   — narxlarga tegmaydi (admin panelda o'zgargan bo'lsa)
import { writeFileSync } from 'node:fs';
import { PrismaClient } from '@prisma/client';
import { INFO } from './info/index.js';
import { seedProductsData } from './seed.js';

const dry = process.argv.includes('--dry');
const withPrice = !process.argv.includes('--no-price');

const ru = {};
for (const { uz, ru: text, features } of Object.values(INFO)) {
  ru[uz] = text;
  for (const [fUz, fRu] of features) if (fUz !== fRu) ru[fUz] = fRu;
}
writeFileSync(new URL('../frontend/src/lib/catalog-ru.json', import.meta.url), `${JSON.stringify(ru, null, 2)}\n`);

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const prisma = new PrismaClient();

try {
  const rows = new Map(seedProductsData().map((r) => [r.name, r]));
  const products = await prisma.product.findMany({ orderBy: { id: 'asc' } });
  const updates = [];

  for (const p of products) {
    const row = rows.get(p.name);
    if (!row) continue; // admin qo'shgan mahsulot — katalogda yo'q
    const data = {};
    for (const key of ['category', 'description', 'features']) if (!same(p[key], row[key])) data[key] = row[key];
    if (withPrice) {
      if (Number(p.price) !== row.price) data.price = row.price;
      const byColor = new Map(row.colors.map((c) => [c.name, c.price]));
      const colors = Array.isArray(p.colors) ? p.colors : [];
      const next = colors.map(({ price, ...c }) => {
        const value = byColor.has(c.name) ? byColor.get(c.name) : price;
        return value === undefined ? c : { ...c, price: value };
      });
      if (next.some((c, i) => c.price !== colors[i].price)) data.colors = next;
    }
    if (!Object.keys(data).length) continue;
    const price = data.price === undefined ? '' : ` (narx ${Number(p.price)} → ${data.price})`;
    console.log(`${dry ? '[dry] ' : ''}#${p.id} ${p.name}: ${Object.keys(data).join(', ')}${price}`);
    updates.push(prisma.product.update({ where: { id: p.id }, data }));
  }
  // Bitta tranzaksiya: yo hammasi yoziladi, yo hech biri
  if (!dry && updates.length) await prisma.$transaction(updates);
  console.log(`${dry ? "O'zgaradi" : 'Yangilandi'}: ${updates.length} ta mahsulot (jami ${products.length})`);
} finally {
  await prisma.$disconnect();
}
