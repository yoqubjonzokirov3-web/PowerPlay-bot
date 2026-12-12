import config from '../config/default.js';
import { getBot } from '../core/bot.js';
import { HttpError } from '../middlewares/auth.middleware.js';
import { CASH, Order } from '../models/Order.js';
import { Setting } from '../models/Setting.js';
import * as msg from './orderMessages.js';

/**
 * Buyurtma bosqichlari: so'rov → kelishilgan narx → to'lov (karta+chek yoki do'konda naqd) → topshirish.
 * Holatni o'zgartirish va tegishli odamlarga botda xabar yuborish faqat shu yerda.
 */

/** Qaysi holatga qaysi holatlardan o'tish mumkin */
const FROM = {
  tolandi: ['kelishildi'],
  yetkazildi: ['tolandi'],
  bekor: ['kutilmoqda', 'kelishildi', 'tolandi'],
};

const PRICE_MAX = 99_999_999;
const SOM_MAX = 2_000_000_000;

const conflict = () => new HttpError(409, "Buyurtma holati o'zgargan. Sahifani yangilang.");

// ── Xabar yuborish ───────────────────────────────────

async function send(chatId, { text, keyboard }, file) {
  const bot = getBot();
  if (!bot) return false;
  const common = { parse_mode: 'HTML', reply_markup: keyboard };
  if (file?.kind === 'photo') await bot.api.sendPhoto(chatId, file.fileId, { ...common, caption: text });
  else if (file) await bot.api.sendDocument(chatId, file.fileId, { ...common, caption: text });
  else await bot.api.sendMessage(chatId, text, { ...common, link_preview_options: { is_disabled: true } });
  return true;
}

const logFail = (chatId, err) => console.warn(`⚠️  Bot xabari yuborilmadi (${chatId}): ${err.description || err.message}`);

/** Mijozga xabar. Yetib bormasa (botni bloklagan va h.k.) — false */
async function notifyCustomer(order, message) {
  const chatId = order.user.telegramId;
  try {
    return await send(chatId, message);
  } catch (err) {
    logFail(chatId, err);
    return false;
  }
}

/** Barcha adminlarga. "Mijozga yozish" tugmasi taqiqlangan bo'lsa — usiz qayta yuboriladi */
async function notifyAdmins(order, build, file) {
  await Promise.all(
    config.admin.telegramIds.map(async (chatId) => {
      try {
        await send(chatId, build(order), file);
      } catch (err) {
        if (!/button/i.test(err.description ?? '')) return logFail(chatId, err);
        await send(chatId, build(order, { chat: false }), file).catch((e) => logFail(chatId, e));
      }
    }),
  );
}

// ── 1. So'rov ────────────────────────────────────────

export async function orderCreated(order) {
  const [notified] = await Promise.all([notifyCustomer(order, msg.requestReceived(order)), notifyAdmins(order, msg.adminNewOrder)]);
  return notified;
}

// ── 2. Kelishilgan narx (to'lovgacha qayta o'zgartirsa ham bo'ladi) ──

export async function agreePrice(id, { price, delivery, som }) {
  const current = await Order.findById(id);
  if (!current) throw new HttpError(404, 'Buyurtma topilmadi');

  const priceCents = Math.round(Number(price) * 100);
  const deliveryCents = current.deliveryType === msg.PICKUP ? 0 : Math.round(Number(delivery || 0) * 100);
  if (!Number.isFinite(priceCents) || priceCents <= 0) throw new HttpError(400, "Kelishilgan narx noto'g'ri");
  if (!Number.isFinite(deliveryCents) || deliveryCents < 0) throw new HttpError(400, "Yetkazib berish narxi noto'g'ri");
  const agreedTotal = (priceCents + deliveryCents) / 100;
  if (agreedTotal > PRICE_MAX) throw new HttpError(400, 'Narx juda katta');

  const agreedSom = som === null || som === undefined || som === '' ? null : Number(som);
  if (agreedSom !== null && (!Number.isInteger(agreedSom) || agreedSom <= 0 || agreedSom > SOM_MAX)) {
    throw new HttpError(400, "So'mdagi summa noto'g'ri");
  }
  if (current.hasReceipt) throw new HttpError(409, "Mijoz chek yuborgan — narxni o'zgartirishdan oldin chekni ko'rib chiqing");

  const order = await Order.updateWhere(
    id,
    { status: { in: ['kutilmoqda', 'kelishildi'] }, receiptFileId: null },
    { status: 'kelishildi', agreedTotal, agreedDelivery: deliveryCents / 100, agreedSom, paymentMethod: '' },
  );
  if (!order) throw conflict();
  return { order, notified: await notifyCustomer(order, msg.priceAgreed(order)) };
}

// ── 3. Mijoz to'lov usulini tanlaydi ─────────────────

/** Mijozning o'ziniki va to'lov kutayotgan buyurtma, aks holda — null */
const payableOrder = async (id, telegramId) => {
  const order = await Order.findById(id);
  return order?.user.telegramId === String(telegramId) && order.status === 'kelishildi' ? order : null;
};

/** Mijozga ko'rsatiladigan xabar; buyurtma to'lov kutmayotgan bo'lsa — null */
export async function paymentMenu(id, telegramId) {
  const order = await payableOrder(id, telegramId);
  if (!order) return null;
  return order.hasReceipt ? msg.receiptReceived(order) : msg.priceAgreed(order);
}

/** Mini App profilidagi "To'lov qilish" — to'lov tugmalari botga qayta yuboriladi */
export async function resendPaymentMenu(id, telegramId) {
  const order = await payableOrder(id, telegramId);
  if (!order) throw conflict();
  return notifyCustomer(order, order.hasReceipt ? msg.receiptReceived(order) : msg.priceAgreed(order));
}

export async function choosePayment(id, telegramId, method) {
  if (!config.shop.paymentMethods.some((m) => m.id === method)) return null;
  const current = await payableOrder(id, telegramId);
  if (!current) return null;
  if (current.hasReceipt) return msg.receiptReceived(current);

  const order = await Order.updateWhere(id, { status: 'kelishildi', receiptFileId: null }, { paymentMethod: method });
  if (!order) return null;

  // Bir usul qayta bosilsa adminlarga takror xabar ketmaydi
  const isNewChoice = current.paymentMethod !== method;
  if (method === CASH) {
    if (isNewChoice) await notifyAdmins(order, msg.adminCashChosen);
    return msg.cashPayment(order);
  }
  const payment = await Setting.payment();
  if (!payment.cardNumber && isNewChoice) await notifyAdmins(order, msg.adminCardMissing);
  return msg.cardPayment(order, payment);
}

// ── 4. Chek ──────────────────────────────────────────

/** file: { fileId, kind: 'photo' | 'document' } */
export async function attachReceipt(id, telegramId, file) {
  if (!(await payableOrder(id, telegramId))) return null;
  const order = await Order.updateWhere(
    id,
    { status: 'kelishildi' },
    { receiptFileId: file.fileId, receiptKind: file.kind, receiptAt: new Date() },
  );
  if (!order) return null;
  await notifyAdmins(order, msg.adminReceipt, file);
  return msg.receiptReceived(order);
}

/** Pul tushmagan — chek olib tashlanadi va mijozdan qayta so'raladi */
export async function rejectReceipt(id) {
  const order = await Order.updateWhere(
    id,
    { status: 'kelishildi', receiptFileId: { not: null } },
    { receiptFileId: null, receiptKind: null, receiptAt: null },
  );
  if (!order) throw conflict();
  return { order, notified: await notifyCustomer(order, msg.receiptRejected(order)) };
}

// ── 5. To'landi / Topshirildi / Bekor qilindi ────────

export async function changeStatus(id, status) {
  if (!Object.hasOwn(FROM, status ?? '')) throw new HttpError(400, "Holat noto'g'ri");
  const order = await Order.updateWhere(
    id,
    { status: { in: FROM[status] } },
    { status, ...(status === 'tolandi' && { paidAt: new Date() }) },
  );
  if (!order) throw conflict();
  return { order, notified: await notifyCustomer(order, msg.statusChanged(order)) };
}
