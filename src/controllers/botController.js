import { InlineKeyboard, Keyboard } from 'grammy';
import config from '../config/default.js';
import { User } from '../models/User.js';

const hasWebApp = () => config.webAppUrl.startsWith('https://');

const shopKeyboard = () =>
  hasWebApp() ? new InlineKeyboard().webApp("🛒 Do'konni ochish", config.webAppUrl) : undefined;

const normalizePhone = (raw) => {
  const digits = String(raw || '').replace(/\D/g, '');
  return digits ? `+${digits}` : null;
};

const prettyPhone = (p) => p.replace(/^\+998(\d{2})(\d{3})(\d{2})(\d{2})$/, '+998 $1 $2 $3 $4');

const contactLines = () => [
  `📍 ${config.shop.address}`,
  ...config.shop.phones.map((p) => `📞 ${prettyPhone(p)}`),
  `💳 To'lov: ${config.shop.paymentMethods.map((m) => m.label).join(', ')}`,
];

export function registerBotHandlers(bot) {
  bot.command('start', async (ctx) => {
    const user = await User.upsertFromTelegram(ctx.from);

    await ctx.reply(
      [
        `Assalomu alaykum, <b>${escapeHtml(ctx.from.first_name || 'mehmon')}</b>! 👋`,
        '',
        `<b>${config.shop.name}</b> — telefon va gadjetlar uchun sifatli aksessuarlar do'koni.`,
        '🎧 Quloqchinlar · ⌚️ Smart soatlar · 🔊 Kolonkalar · ⚡️ Zaryadlovchilar · 🔋 Powerbanklar',
        '',
        ...contactLines(),
        '',
        hasWebApp()
          ? "Pastdagi tugma orqali do'konni oching va bir necha bosishda buyurtma bering 👇"
          : "⚠️ Do'kon hali ulanmagan: .env faylida WEBAPP_URL (https manzil) ko'rsatilmagan.",
      ].join('\n'),
      { parse_mode: 'HTML', reply_markup: shopKeyboard() },
    );

    if (!user.phone) {
      await ctx.reply("Menejerimiz siz bilan bog'lanishi uchun telefon raqamingizni yuboring 📱", {
        reply_markup: new Keyboard().requestContact('📱 Raqamni yuborish').resized().oneTime(),
      });
    }
  });

  bot.command('shop', (ctx) =>
    ctx.reply(hasWebApp() ? "Do'konni ochish uchun tugmani bosing 👇" : "WEBAPP_URL sozlanmagan.", {
      reply_markup: shopKeyboard(),
    }),
  );

  bot.command('aloqa', (ctx) =>
    ctx.reply([`<b>${config.shop.name}</b>`, ...contactLines()].join('\n'), { parse_mode: 'HTML' }),
  );

  bot.command('help', (ctx) =>
    ctx.reply(
      [
        '<b>Buyruqlar</b>',
        "/start — botni ishga tushirish",
        "/shop — do'konni ochish",
        '/aloqa — manzil va telefonlar',
        '/help — yordam',
        '',
        ...contactLines(),
      ].join('\n'),
      { parse_mode: 'HTML' },
    ),
  );

  // Faqat ADMIN_TELEGRAM_IDS dagi foydalanuvchilar uchun: admin panelga kirish tugmasi
  bot.command('admin', async (ctx, next) => {
    const id = String(ctx.from?.id ?? '');
    const admins = config.admin.telegramIds;

    if (!admins.length) {
      // Hali sozlanmagan — do'kon egasi o'z ID'sini bilib olishi uchun
      return ctx.reply(
        [
          '🔐 Admin hali sozlanmagan.',
          `Sizning Telegram ID: <code>${id}</code>`,
          '',
          "Uni Render → Environment'da <code>ADMIN_TELEGRAM_IDS</code> ga yozing va servisni qayta ishga tushiring.",
        ].join('\n'),
        { parse_mode: 'HTML' },
      );
    }
    // Boshqalar uchun bu buyruq yo'qdek — oddiy xabar kabi javob oladi
    if (!admins.includes(id)) return next();
    if (!hasWebApp()) return ctx.reply("WEBAPP_URL sozlanmagan — admin panel manzili noma'lum.");

    const url = `${config.webAppUrl}/admin`;
    await ctx.reply('🔐 <b>Admin panel</b>\nBuyurtmalar va mahsulotlarni boshqarish 👇', {
      parse_mode: 'HTML',
      reply_markup: new InlineKeyboard().webApp('📱 Telegram ichida ochish', url).row().url('🌐 Brauzerda ochish', url),
    });
  });

  bot.on('message:contact', async (ctx) => {
    const { contact } = ctx.message;
    if (contact.user_id && contact.user_id !== ctx.from.id) {
      return ctx.reply("Iltimos, o'zingizning raqamingizni yuboring.");
    }
    await User.upsertFromTelegram(ctx.from, { phone: normalizePhone(contact.phone_number) });
    await ctx.reply('Rahmat! Raqamingiz saqlandi ✅', { reply_markup: { remove_keyboard: true } });
    if (hasWebApp()) await ctx.reply("Endi xarid qilishingiz mumkin 👇", { reply_markup: shopKeyboard() });
  });

  bot.on('message', (ctx) =>
    ctx.reply("Xabaringiz uchun rahmat! Buyurtma berish uchun do'konni oching 👇", { reply_markup: shopKeyboard() }),
  );
}

export async function sendOrderConfirmation(bot, telegramId) {
  if (!bot) return false;
  try {
    await bot.api.sendMessage(telegramId, config.bot.orderMessage);
    return true;
  } catch (err) {
    console.warn(`⚠️  Bot xabari yuborilmadi (${telegramId}): ${err.description || err.message}`);
    return false;
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
}
