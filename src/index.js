import express from 'express';
import cors from 'cors';
import config from './config/default.js';
import { connectDB, disconnectDB, prisma } from './database/connection.js';
import { startBot, stopBot } from './core/bot.js';
import { seedProducts } from '../prisma/seed.js';
import botRoutes from './routes/bot.routes.js';
import clientRoutes from './routes/client.routes.js';
import adminRoutes from './routes/admin.routes.js';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', true);
// Frontend (Vercel) boshqa domendan murojaat qiladi — faqat ruxsat berilgan manzillar
const allowedOrigins = new Set([config.webAppUrl, ...config.corsOrigins].filter(Boolean));
const isLocalOrigin = (origin) => /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
app.use(
  cors({
    origin: (origin, cb) =>
      cb(null, !origin || allowedOrigins.has(origin) || (config.env !== 'production' && isLocalOrigin(origin))),
    maxAge: 86400,
  }),
);
app.use(express.json({ limit: '1mb' }));

app.get('/', (_req, res) => res.json({ name: 'PowerPlay API', ok: true }));
app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date().toISOString() }));
app.use('/api/bot', botRoutes);
app.use('/api/client', clientRoutes);
app.use('/api/admin', adminRoutes);
app.use((_req, res) => res.status(404).json({ error: 'Topilmadi' }));

app.use((err, _req, res, _next) => {
  if (err?.code === 'P2025') return res.status(404).json({ error: 'Yozuv topilmadi' });
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: "JSON noto'g'ri" });
  const status = err.status || 500;
  if (status >= 500) console.error('💥', err);
  res.status(status).json({ error: status >= 500 ? 'Serverda xatolik yuz berdi' : err.message });
});

async function main() {
  await connectDB();
  console.log('🗄️  Bazaga ulandi (Neon PostgreSQL)');

  const seeded = await seedProducts(prisma);
  if (seeded) console.log(`🌱 Baza bo'sh edi — ${seeded} ta aksessuar qo'shildi`);

  const server = app.listen(config.port, () => {
    console.log(`🚀 API: ${config.publicUrl || `http://localhost:${config.port}`}/api`);
  });

  await startBot();

  const shutdown = async (signal) => {
    console.log(`\n${signal} — to'xtatilmoqda...`);
    server.close();
    await Promise.allSettled([stopBot(), disconnectDB()]);
    process.exit(0);
  };
  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch(async (err) => {
  console.error('❌ Server ishga tushmadi:', err.message);
  await disconnectDB().catch(() => {});
  process.exit(1);
});
