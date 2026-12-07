import config from '../config/default.js';
import { HttpError } from '../middlewares/auth.middleware.js';
import { Product } from '../models/Product.js';
import { Order } from '../models/Order.js';
import { User } from '../models/User.js';
import { getBot } from '../core/bot.js';
import { sendOrderConfirmation } from './botController.js';

const publicProduct = (p) => ({
  id: p.id,
  imageUrl: p.imageUrl,
  name: p.name,
  description: p.description,
  features: p.features,
  warranty: p.warranty,
  price: p.price,
  category: p.category,
  bestseller: p.bestseller,
  premium: p.premium,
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
    orderBump: config.shop.orderBump,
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
  const { items, bump, phone, location, latitude, longitude, paymentMethod } = req.body ?? {};

  if (!Array.isArray(items) || items.length === 0) throw new HttpError(400, "Savatcha bo'sh");
  if (items.length > 50) throw new HttpError(400, "Mahsulotlar soni juda ko'p");

  const qtyById = new Map();
  for (const it of items) {
    const id = Number(it?.productId);
    const qty = Math.floor(Number(it?.qty));
    if (!Number.isInteger(id) || id <= 0 || !Number.isInteger(qty) || qty <= 0 || qty > 99) {
      throw new HttpError(400, "Mahsulot ma'lumotlari noto'g'ri");
    }
    qtyById.set(id, (qtyById.get(id) ?? 0) + qty);
  }

  const products = await Product.findByIds([...qtyById.keys()]);
  if (products.length !== qtyById.size) throw new HttpError(409, "Ba'zi mahsulotlar sotuvda yo'q. Savatchani yangilang.");

  const normalizedPhone = normalizePhone(phone);
  if (!normalizedPhone) throw new HttpError(400, "Telefon raqamini to'g'ri kiriting");

  const lat = latitude === null || latitude === undefined || latitude === '' ? null : Number(latitude);
  const lng = longitude === null || longitude === undefined || longitude === '' ? null : Number(longitude);
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
  const address = String(location ?? '').trim().slice(0, 500);
  if (!address && !hasCoords) throw new HttpError(400, 'Yetkazib berish manzilini kiriting');

  const method = config.shop.paymentMethods.find((m) => m.id === paymentMethod) ?? config.shop.paymentMethods[0];

  const orderItems = products.map((p) => ({
    productId: p.id,
    name: p.name,
    imageUrl: p.imageUrl,
    price: p.price,
    qty: qtyById.get(p.id),
  }));

  if (bump) {
    const b = config.shop.orderBump;
    orderItems.push({ productId: null, bump: true, name: b.name, imageUrl: b.imageUrl, price: b.price, qty: 1 });
  }

  const totalCents = orderItems.reduce((sum, it) => sum + cents(it.price) * it.qty, 0) + cents(config.shop.deliveryPrice);
  const total = totalCents / 100;

  const user = await User.upsertFromTelegram(req.tgUser, { phone: normalizedPhone });

  const order = await Order.create({
    userId: user.id,
    items: orderItems,
    total,
    location: address || `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
    latitude: hasCoords ? lat : null,
    longitude: hasCoords ? lng : null,
    paymentMethod: method.id,
  });

  const notified = req.tgUser.isDev ? false : await sendOrderConfirmation(getBot(), req.tgUser.id);

  res.status(201).json({ order, notified });
}
