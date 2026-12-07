import { PrismaClient } from '@prisma/client';
import config from '../config/default.js';

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__prisma ??
  new PrismaClient({
    log: config.env === 'development' ? ['warn', 'error'] : ['error'],
  });

if (config.env !== 'production') globalForPrisma.__prisma = prisma;

export async function connectDB(retries = 3) {
  for (let attempt = 1; ; attempt++) {
    try {
      await prisma.$connect();
      await prisma.$queryRaw`SELECT 1`;
      return prisma;
    } catch (err) {
      if (attempt >= retries) throw err;
      console.warn(`⏳ Bazaga ulanib bo'lmadi (${attempt}/${retries}), qayta urinish...`);
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

export async function disconnectDB() {
  await prisma.$disconnect();
}
