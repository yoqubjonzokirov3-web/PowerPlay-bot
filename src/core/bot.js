import { Bot } from 'grammy';
import config from '../config/default.js';
import { registerBotHandlers } from '../controllers/botController.js';

/** callback_query — narx/to'lov tugmalari uchun */
const ALLOWED_UPDATES = ['message', 'callback_query'];

let bot = null;

export function getBot() {
  return bot;
}

export function createBot() {
  if (!config.bot.token) {
    console.warn('⚠️  BOT_TOKEN topilmadi — bot ishga tushirilmaydi');
    return null;
  }
  bot = new Bot(config.bot.token);
  registerBotHandlers(bot);
  bot.catch((err) => console.error('🤖 Bot xatosi:', err.error?.message || err.message));
  return bot;
}

const COMMANDS = [
  { command: 'start', description: 'Botni ishga tushirish' },
  { command: 'shop', description: "Do'konni ochish" },
  { command: 'aloqa', description: 'Manzil va telefonlar' },
  { command: 'help', description: 'Yordam' },
];

async function configureMenu() {
  await bot.api.setMyCommands(COMMANDS);

  // /admin — menyuda faqat adminlarga ko'rinadi
  for (const chatId of config.admin.telegramIds) {
    await bot.api
      .setMyCommands([...COMMANDS, { command: 'admin', description: 'Admin panel' }], {
        scope: { type: 'chat', chat_id: Number(chatId) },
      })
      .catch((err) => console.warn(`⚠️  Admin menyusi o'rnatilmadi (${chatId}): ${err.description || err.message}`));
  }

  if (config.webAppUrl.startsWith('https://')) {
    await bot.api.setChatMenuButton({
      menu_button: { type: 'web_app', text: "🛒 Do'kon", web_app: { url: config.webAppUrl } },
    });
    console.log(`🔗 Mini App tugmasi ulandi: ${config.webAppUrl}`);
  } else {
    await bot.api.setChatMenuButton({ menu_button: { type: 'commands' } });
    console.warn("⚠️  WEBAPP_URL https emas — Mini App tugmasi o'rnatilmadi (Vercel manzilini yozing)");
  }
}

export async function startBot() {
  if (!createBot()) return null;

  // off — bot xabarlarni qabul qilmaydi, faqat buyurtma xabarini yuboradi (prod webhook'ni buzmaslik uchun)
  if (config.bot.mode === 'off') {
    console.log("🤖 BOT_MODE=off — bot faqat xabar yuborish uchun ishlaydi");
    return bot;
  }

  try {
    await bot.init();
    await configureMenu();

    if (config.bot.mode === 'webhook') {
      if (!config.publicUrl.startsWith('https://')) throw new Error('Webhook rejimi uchun PUBLIC_URL (https) kerak');
      const url = `${config.publicUrl}/api/bot/webhook`;
      // drop_pending_updates yo'q: uyquda bo'lgan serverni uyg'otgan xabar yo'qolmasin
      await bot.api.setWebhook(url, {
        secret_token: config.bot.webhookSecret || undefined,
        allowed_updates: ALLOWED_UPDATES,
      });
      console.log(`🤖 @${bot.botInfo.username} webhook rejimida: ${url}`);
    } else {
      await bot.api.deleteWebhook({ drop_pending_updates: false });
      bot.start({
        drop_pending_updates: true,
        allowed_updates: ALLOWED_UPDATES,
        onStart: (info) => console.log(`🤖 @${info.username} polling rejimida ishga tushdi`),
      }).catch((err) => console.error('🤖 Polling to\'xtadi:', err.message));
    }
  } catch (err) {
    console.error(`❌ Bot ishga tushmadi: ${err.description || err.message}`);
  }
  return bot;
}

export async function stopBot() {
  if (bot?.isRunning()) await bot.stop();
}
