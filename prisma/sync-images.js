// Katalog rasmlarini bazaga yozadi: frontend/public/products/ ga yangi rasm qo'shilgandan keyin ishga tushiring.
// Mahsulot nomi bo'yicha topadi va FAQAT rasm yo'llarini (asosiy rasm + ranglar rasmi) yangilaydi:
// narx, tavsif, ranglar ro'yxati va admin o'zgartirgan boshqa maydonlarga tegmaydi. Hech narsa o'chirilmaydi.
//   npm run db:sync-images            — o'zgarishlarni yozadi
//   npm run db:sync-images -- --dry   — faqat nima o'zgarishini ko'rsatadi
import { PrismaClient } from '@prisma/client';
import { seedProductsData } from './seed.js';

const dry = process.argv.includes('--dry');
const prisma = new PrismaClient();

try {
  const rows = new Map(seedProductsData().map((r) => [r.name, r]));
  const products = await prisma.product.findMany({ select: { id: true, name: true, imageUrl: true, colors: true } });
  let changed = 0;

  for (const p of products) {
    const row = rows.get(p.name);
    if (!row) continue; // admin qo'shgan mahsulot — katalogda yo'q
    const byColor = new Map(row.colors.map((c) => [c.name, c.imageUrl]));
    const colors = Array.isArray(p.colors) ? p.colors : [];
    const nextColors = colors.map((c) => (byColor.has(c.name) ? { ...c, imageUrl: byColor.get(c.name) } : c));
    const data = {};
    if (p.imageUrl !== row.imageUrl) data.imageUrl = row.imageUrl;
    if (JSON.stringify(nextColors) !== JSON.stringify(colors)) data.colors = nextColors;
    if (!Object.keys(data).length) continue;
    changed++;
    console.log(`${dry ? '[dry] ' : ''}#${p.id} ${p.name}: ${Object.keys(data).join(', ')}`);
    if (!dry) await prisma.product.update({ where: { id: p.id }, data });
  }
  console.log(`${dry ? "O'zgaradi" : 'Yangilandi'}: ${changed} ta mahsulot (jami ${products.length})`);
} finally {
  await prisma.$disconnect();
}
