import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PrismaClient } from '@prisma/client';
import { toProductRows } from './catalog.js';

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../frontend/public');

/** Rasm fayli frontend/public ichida bormi (yo'q bo'lsa — mahsulotning asosiy rasmi ishlatiladi) */
const hasImage = (url) => existsSync(path.join(publicDir, url));

export const seedProductsData = () => toProductRows(hasImage);

// reset: true — katalogdagi barcha mahsulotlarni o'chirib, ro'yxatni qaytadan yozadi
// (eski buyurtmalar o'zgarmaydi: ularda mahsulot nomi, rangi va narxi saqlangan)
export async function seedProducts(prisma, { reset = false } = {}) {
  const data = seedProductsData();
  if (reset) {
    return prisma.$transaction(async (tx) => {
      await tx.product.deleteMany();
      // createMany tartibni saqlaydi: id katalogdagi tartib bo'yicha o'sadi
      const { count } = await tx.product.createMany({ data });
      return count;
    });
  }
  const count = await prisma.product.count();
  if (count > 0) return 0;
  const { count: created } = await prisma.product.createMany({ data });
  return created;
}

const isDirectRun = import.meta.url === pathToFileURL(process.argv[1] ?? '').href;

if (isDirectRun) {
  const prisma = new PrismaClient();
  const reset = process.argv.includes('--reset');
  try {
    const created = await seedProducts(prisma, { reset });
    console.log(created ? `✅ ${created} ta aksessuar qo'shildi` : "ℹ️  Mahsulotlar allaqachon mavjud — seed o'tkazib yuborildi");
  } catch (err) {
    console.error('❌ Seed xatosi:', err);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}
