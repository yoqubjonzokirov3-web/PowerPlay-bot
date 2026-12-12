import config from '../config/default.js';
import { HttpError } from '../middlewares/auth.middleware.js';
import { priceFor, Product } from '../models/Product.js';
import { Order } from '../models/Order.js';
import { User } from '../models/User.js';
import { orderCreated, resendPaymentMenu } from '../services/orderFlow.js';
import { PICKUP } from '../services/orderMessages.js';

const publicProduct = (p) => ({
  id: p.id,
  imageUrl: p.imageUrl,
  name: p.name,
  description: p.description,
  features: p.features,
  warranty: p.warranty,
  price: p.price,
  category: p.category,
  brand: p.brand,
  colors: p.colors,
  bestseller: p.bestseller,
});

const cents = (usd) => Math.round(Number(usd) * 100);

function normalizePhone(raw) {
  let digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 9) digits = `998${digits}`;
  if (digits.length < 9 || digits.length > 15) return null;
  return `+${digits}`;
}

export async function getProducts(req, res) {
  const products = await Product.findAll();
  res.json(products.map(publicProduct));
}

export async function getConfig(_req, res) {
  const categories = await Product.categories();
  res.json({
    shopName: config.shop.name,
    currency: config.shop.currency,
    address: config.shop.address,
    mapUrl: config.shop.mapUrl,
    phones: config.shop.phones,
    paymentMethods: config.shop.paymentMethods,
    deliveryPrice: config.shop.deliveryPrice,
    categories,
  });
}

export async function getMe(req, res) {
  const user = await User.findByTelegramId(req.tgUser.id);
  res.json({
    telegramId: String(req.tgUser.id),
    name: user?.name ?? [req.tgUser.first_name, req.tgUser.last_name].filter(Boolean).join(' '),
    username: user?.username ?? req.tgUser.username ?? null,
    phone: user?.phone ?? null,
    isDev: Boolean(req.tgUser.isDev),
  });
}

export async function getMyOrders(req, res) {
  const user = await User.findByTelegramId(req.tgUser.id);
  if (!user) return res.json([]);
  const orders = await Order.findByUser(user.id);
  res.json(orders);
}

export async function createOrder(req, res) {
  const { items, phone, location, latitude, longitude, deliveryType, lang } = req.body ?? {};

  if (!Array.isArray(items) || items.length === 0) throw new HttpError(400, "Savatcha bo'sh");
  if (items.length > 50) throw new HttpError(400, "Mahsulotlar soni juda ko'p");

  // Bir xil mahsulot + rang qatorlari birlashtiriladi
  const lines = new Map();
  for (const it of items) {
    const id = Number(it?.productId);
    const qty = Math.floor(Number(it?.qty));
    const color = typeof it?.color === 'string' ? it.color.trim().slice(0, 40) : '';
    if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(qty) || qty <= 0 || qty > 99) {
      throw new HttpError(400, "Mahsulot ma'lumotlari noto'g'ri");
    }
    const key = `${id}|${color}`;
    const line = lines.get(key) ?? { productId: id, color, qty: 0 };
    line.qty = Math.min(99, line.qty + qty);
    lines.set(key, line);
  }

  const ids = [...new Set([...lines.values()].map((l) => l.productId))];
  const products = await Product.findByIds(ids);
  if (products.length !== ids.length) throw new HttpError(409, "Ba'zi mahsulotlar sotuvda yo'q. Savatchani yangilang.");
  const productById = new Map(products.map((p) => [p.id, p]));

  const normalizedPhone = normalizePhone(phone);
  if (!normalizedPhone) throw new HttpError(400, "Telefon raqamini to'g'ri kiriting");

  const pickup = deliveryType === PICKUP;
  const lat = latitude === null || latitude === undefined || latitude === '' ? null : Number(latitude);
  const lng = longitude === null || longitude === undefined || longitude === '' ? null : Number(longitude);
  const hasCoords = !pickup && Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  const address = String(location ?? '').trim().slice(0, 500);
  if (!pickup && !address && !hasCoords) throw new HttpError(400, 'Yetkazib berish manzilini kiriting');

  const orderItems = [...lines.values()].map(({ productId, color, qty }) => {
    const p = productById.get(productId);
    let picked = null;
    if (p.colors.length) {
      // Rangi bor mahsulot: rang ko'rsatilmagan bo'lsa — birinchi rang
      picked = color ? p.colors.find((c) => c.name === color) : p.colors[0];
      if (!picked) throw new HttpError(409, `"${p.name}" uchun tanlangan rang sotuvda yo'q. Savatchani yangilang.`);
    }
    return {
      productId: p.id,
      name: p.name,
      color: picked?.name ?? null,
      imageUrl: picked?.imageUrl || p.imageUrl,
      price: priceFor(p, picked?.name),
      qty,
    };
  });

  // Katalog narxi. Yakuniy narxni admin mijoz bilan kelishib kiritadi
  const itemsCents = orderItems.reduce((sum, it) => sum + cents(it.price) * it.qty, 0);
  const total = (itemsCents + (pickup ? 0 : cents(config.shop.deliveryPrice))) / 100;

  const user = await User.upsertFromTelegram(req.tgUser, { phone: normalizedPhone });

  const order = await Order.create({
    userId: user.id,
    items: orderItems,
    total,
    deliveryType: pickup ? PICKUP : 'yetkazish',
    location: pickup ? "Do'kondan olib ketish" : address || `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
    latitude: hasCoords ? lat : null,
    longitude: hasCoords ? lng : null,
    lang: lang === 'ru' ? 'ru' : 'uz',
  });

  // Brauzerdagi sinov (DEV_AUTH) buyurtmasi haqida hech kimga xabar ketmaydi
  const notified = req.tgUser.isDev ? false : await orderCreated(order);

  res.status(201).json({ order, notified });
}

/** Profildagi "To'lov qilish" — to'lov usullari xabari botga qayta yuboriladi */
export async function requestPayment(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) throw new HttpError(400, "ID noto'g'ri");
  res.json({ notified: await resendPaymentMenu(id, req.tgUser.id) });
}
