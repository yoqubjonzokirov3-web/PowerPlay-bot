import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

try {
  process.loadEnvFile(path.join(rootDir, '.env'));
} catch {
  // .env yo'q bo'lsa — muhit o'zgaruvchilaridan foydalaniladi
}

const env = process.env;

// Hosting panellariga .env'dan ko'chirilganda qolib ketgan qo'shtirnoq va bo'sh joylarni tozalash
for (const key of ['DATABASE_URL', 'DIRECT_URL', 'BOT_TOKEN', 'BOT_WEBHOOK_SECRET', 'ADMIN_USERNAME', 'ADMIN_PASSWORD', 'JWT_SECRET', 'WEBAPP_URL', 'PUBLIC_URL']) {
  if (env[key]) env[key] = env[key].trim().replace(/^(["'])(.*)\1$/s, '$2').trim();
}

// Baza manzili: qiymat ichidan faqat postgresql://... qismini olish (masalan `psql '...'` yoki `KEY=...` bo'lsa ham)
for (const key of ['DATABASE_URL', 'DIRECT_URL']) {
  const raw = env[key];
  if (!raw) continue;
  const match = raw.match(/postgres(?:ql)?:\/\/[^\s"'`]+/);
  if (match) env[key] = match[0];
  else console.warn(`⚠️  ${key} postgresql:// manzil emas (boshi: "${raw.slice(0, 3)}…", uzunligi: ${raw.length})`);
}

const bool = (v, def = false) => (v === undefined || v === '' ? def : ['1', 'true', 'yes', 'on'].includes(String(v).toLowerCase()));

const cableImage = 'https://images.unsplash.com/photo-1639675960002-2f414c58ed79?w=600&q=80&auto=format&fit=crop';

const config = {
  rootDir,
  env: env.NODE_ENV || 'development',
  port: Number(env.PORT) || 5000,

  bot: {
    token: env.BOT_TOKEN || '',
    /** polling — lokal; webhook — Render; off — bot faqat xabar yuboradi (webhook'ga tegmaydi) */
    mode: (env.BOT_MODE || 'polling').toLowerCase(),
    webhookSecret: env.BOT_WEBHOOK_SECRET || '',
    orderMessage: "Buyurtmangiz muvaffaqiyatli qabul qilindi! Menejerimiz tez orada bog'lanadi 🎧",
  },

  /** Mini App (Vercel) manzili — bot tugmasi va CORS uchun */
  webAppUrl: (env.WEBAPP_URL || '').replace(/\/+$/, ''),
  /** Backend'ning ochiq manzili (webhook uchun). Render buni RENDER_EXTERNAL_URL orqali o'zi beradi */
  publicUrl: (env.PUBLIC_URL || env.RENDER_EXTERNAL_URL || '').replace(/\/+$/, ''),
  /** Qo'shimcha ruxsat berilgan frontend manzillari (vergul bilan) */
  corsOrigins: (env.CORS_ORIGINS || '')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean),

  admin: {
    username: env.ADMIN_USERNAME || 'admin',
    password: env.ADMIN_PASSWORD || '',
    jwtSecret: env.JWT_SECRET || '',
    tokenTtl: '7d',
  },

  auth: {
    devAuth: bool(env.DEV_AUTH, false),
    devTelegramId: env.DEV_TELEGRAM_ID || '100000001',
    initDataMaxAgeSec: 60 * 60 * 24,
  },

  shop: {
    name: 'PowerPlay',
    currency: 'USD',
    address: "Malika bozori, A-31 do'kon",
    mapUrl: `https://yandex.uz/maps/?text=${encodeURIComponent('Malika bozori, Toshkent')}`,
    phones: ['+998903597949', '+998881094848'],
    orderBump: {
      id: 'usb-c-cable',
      name: 'USB-C kabel (1 m)',
      price: 1.99, // USD
      imageUrl: cableImage,
    },
    paymentMethods: [
      { id: 'naqd', label: 'Naqd' },
      { id: 'terminal', label: 'Terminal' },
      { id: 'click', label: 'Click' },
      { id: 'payme', label: 'Payme' },
      { id: 'paynet', label: 'Paynet' },
    ],
    deliveryPrice: 0,
  },
};

export default config;
