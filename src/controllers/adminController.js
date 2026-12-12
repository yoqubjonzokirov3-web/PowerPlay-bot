import config from '../config/default.js';
import { HttpError, safeEqual, signAdminToken } from '../middlewares/auth.middleware.js';
import { Product, sanitizeProduct } from '../models/Product.js';
import { Order } from '../models/Order.js';
import { Setting } from '../models/Setting.js';
import { getBot } from '../core/bot.js';
import { agreePrice, changeStatus, rejectReceipt } from '../services/orderFlow.js';

const parseId = (raw) => {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) throw new HttpError(400, "ID noto'g'ri");
  return id;
};

export async function login(req, res) {
  const { username = '', password = '' } = req.body ?? {};
  if (!config.admin.password || !config.admin.jwtSecret) {
    throw new HttpError(500, '.env faylida ADMIN_PASSWORD va JWT_SECRET sozlanmagan');
  }
  const userOk = safeEqual(username, config.admin.username);
  const passOk = safeEqual(password, config.admin.password);
  if (!(userOk && passOk)) throw new HttpError(401, "Login yoki parol noto'g'ri");
  res.json({ token: signAdminToken(username), username });
}

export async function me(req, res) {
  res.json({ username: req.admin.sub });
}

export async function stats(_req, res) {
  res.json(await Order.stats());
}

export async function listOrders(req, res) {
  res.json(await Order.findAll({ status: req.query.status }));
}

export async function updateOrderStatus(req, res) {
  res.json(await changeStatus(parseId(req.params.id), req.body?.status));
}

/** Kelishilgan narx: { price, delivery, som } → mijozga botda to'lov tugmalari boradi */
export async function agreeOrder(req, res) {
  res.json(await agreePrice(parseId(req.params.id), req.body ?? {}));
}

export async function rejectOrderReceipt(req, res) {
  res.json(await rejectReceipt(parseId(req.params.id)));
}

const RECEIPT_TYPES = { pdf: 'application/pdf', png: 'image/png', webp: 'image/webp' };

/** Chek Telegram'dan olib beriladi: fayl havolasida bot tokeni bor, shuning uchun brauzerga berilmaydi */
export async function getOrderReceipt(req, res) {
  const receipt = await Order.receipt(parseId(req.params.id));
  const bot = getBot();
  if (!receipt || !bot) throw new HttpError(404, 'Chek topilmadi');

  const file = await bot.api.getFile(receipt.fileId).catch(() => null);
  const response = file && (await fetch(`https://api.telegram.org/file/bot${config.bot.token}/${file.file_path}`).catch(() => null));
  if (!response?.ok) throw new HttpError(502, "Chekni Telegram'dan olib bo'lmadi. Botdagi xabardan qarang.");

  const ext = file.file_path.split('.').pop().toLowerCase();
  res.set({ 'Content-Type': RECEIPT_TYPES[ext] ?? 'image/jpeg', 'X-Content-Type-Options': 'nosniff' });
  res.send(Buffer.from(await response.arrayBuffer()));
}

export async function getPaymentSettings(_req, res) {
  res.json(await Setting.payment());
}

export async function updatePaymentSettings(req, res) {
  const body = req.body ?? {};
  const cardNumber = String(body.cardNumber ?? '').replace(/\D/g, '');
  if (cardNumber && cardNumber.length !== 16) throw new HttpError(400, "Karta raqami 16 ta raqamdan iborat bo'lishi kerak");

  const cardHolder = String(body.cardHolder ?? '').trim().slice(0, 60);
  if (cardNumber && !cardHolder) throw new HttpError(400, 'Karta egasining ismini kiriting');

  const usdRate = body.usdRate === null || body.usdRate === undefined || body.usdRate === '' ? null : Number(body.usdRate);
  if (usdRate !== null && !(usdRate > 0 && usdRate < 1_000_000)) throw new HttpError(400, "Dollar kursi noto'g'ri");

  res.json(await Setting.savePayment({ cardNumber, cardHolder, usdRate }));
}

export async function deleteOrder(req, res) {
  await Order.remove(parseId(req.params.id));
  res.status(204).end();
}

export async function listProducts(_req, res) {
  res.json(await Product.findAll());
}

export async function createProduct(req, res) {
  const { data, errors } = sanitizeProduct(req.body ?? {});
  if (errors.length) throw new HttpError(400, errors.join('. '));
  res.status(201).json(await Product.create(data));
}

export async function updateProduct(req, res) {
  const id = parseId(req.params.id);
  const { data, errors } = sanitizeProduct(req.body ?? {}, { partial: true });
  if (errors.length) throw new HttpError(400, errors.join('. '));
  res.json(await Product.update(id, data));
}

export async function deleteProduct(req, res) {
  await Product.remove(parseId(req.params.id));
  res.status(204).end();
}
