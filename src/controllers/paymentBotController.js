import { InlineKeyboard } from 'grammy';
import config from '../config/default.js';
import { HttpError } from '../middlewares/auth.middleware.js';
import { Order } from '../models/Order.js';
import { attachReceipt, changeStatus, choosePayment, paymentMenu, rejectReceipt } from '../services/orderFlow.js';

const isAdmin = (ctx) => config.admin.telegramIds.includes(String(ctx.from?.id ?? ''));

/** Server uyqudan uyg'onguncha tugma "eskirib" qolishi mumkin — bu xato emas */
const answer = (ctx, text, alert = false) =>
  ctx.answerCallbackQuery(text ? { text, show_alert: alert } : undefined).catch(() => {});

const closed = (ctx) =>
  answer(ctx, ctx.from?.language_code === 'ru' ? 'Этот заказ уже изменён' : "Bu buyurtma holati o'zgargan", true);

/** Xabarni o'z joyida almashtirish. Matn o'zgarmagan bo'lsa Telegram xato beradi — e'tiborsiz qoldiriladi */
const replaceMessage = (ctx, { text, keyboard }) =>
  ctx
    .editMessageText(text, { parse_mode: 'HTML', reply_markup: keyboard, link_preview_options: { is_disabled: true } })
    .catch((err) => {
      if (!/not modified/.test(err.description ?? '')) throw err;
    });

/** Chek: rasm yoki rasm/PDF fayl. Boshqa narsa bo'lsa — null */
const receiptFile = (message) => {
  if (message?.photo) return { fileId: message.photo.at(-1).file_id, kind: 'photo' };
  const doc = message?.document;
  if (doc && /^(image\/|application\/pdf$)/.test(doc.mime_type ?? '')) return { fileId: doc.file_id, kind: 'document' };
  return null;
};

/** Narx kelishilgandan keyingi tugmalar: to'lov usuli, chek, admin tasdig'i */
export function registerPaymentHandlers(bot) {
  // ── Mijoz: to'lov usuli ──
  bot.callbackQuery(/^pay:(\d+):(\w+)$/, async (ctx) => {
    const message = await choosePayment(Number(ctx.match[1]), ctx.from.id, ctx.match[2]);
    if (!message) return closed(ctx);
    await answer(ctx);
    await replaceMessage(ctx, message);
  });

  bot.callbackQuery(/^menu:(\d+)$/, async (ctx) => {
    const message = await paymentMenu(Number(ctx.match[1]), ctx.from.id);
    if (!message) return closed(ctx);
    await answer(ctx);
    await replaceMessage(ctx, message);
  });

  // ── Mijoz: chek rasmi ──
  bot.on(['message:photo', 'message:document'], async (ctx, next) => {
    const file = receiptFile(ctx.message);
    const orders = file ? await Order.awaitingReceipt(ctx.from.id) : [];
    if (!orders.length) return next();

    if (orders.length === 1) {
      const message = await attachReceipt(orders[0].id, ctx.from.id, file);
      return message ? ctx.reply(message.text) : next();
    }

    // Bir nechta buyurtma to'lov kutyapti — qaysi biriniki ekanini mijozning o'zi tanlaydi
    const keyboard = new InlineKeyboard();
    orders.forEach((o) => keyboard.text(`#${o.id} — ${o.items[0].name}`.slice(0, 60), `rc:${o.id}`).row());
    await ctx.reply(orders[0].lang === 'ru' ? 'К какому заказу относится этот чек?' : 'Bu chek qaysi buyurtmaga tegishli?', {
      reply_markup: keyboard,
      reply_parameters: { message_id: ctx.message.message_id },
    });
  });

  bot.callbackQuery(/^rc:(\d+)$/, async (ctx) => {
    const file = receiptFile(ctx.callbackQuery.message?.reply_to_message);
    const message = file && (await attachReceipt(Number(ctx.match[1]), ctx.from.id, file));
    if (!message) return closed(ctx);
    await answer(ctx);
    await replaceMessage(ctx, message);
  });

  // ── Admin: pul tushdi / tushmagan ──
  bot.callbackQuery(/^(ok|bad):(\d+)$/, async (ctx) => {
    if (!isAdmin(ctx)) return answer(ctx);
    const paid = ctx.match[1] === 'ok';
    const id = Number(ctx.match[2]);
    try {
      const { notified } = paid ? await changeStatus(id, 'tolandi') : await rejectReceipt(id);
      const done = paid ? `#${id} — to'landi ✅` : `#${id} — chek qaytarildi ❌`;
      await answer(ctx, `${done} ${notified ? 'Mijozga xabar ketdi.' : "Mijozga xabar YETMADI — o'zingiz bog'laning."}`, !notified);
    } catch (err) {
      if (!(err instanceof HttpError)) throw err;
      await answer(ctx, "Bu buyurtma allaqachon ko'rib chiqilgan", true);
    }
    // Ishlatilgan tugmalar olib tashlanadi
    await ctx.editMessageReplyMarkup().catch(() => {});
  });

  bot.on('callback_query', (ctx) => answer(ctx));
}
