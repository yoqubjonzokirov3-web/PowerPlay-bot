import config from '../config/default.js';
import { HttpError, safeEqual, signAdminToken } from '../middlewares/auth.middleware.js';
import { Product, sanitizeProduct } from '../models/Product.js';
import { Order, ORDER_STATUSES } from '../models/Order.js';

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
  const id = parseId(req.params.id);
  const { status } = req.body ?? {};
  if (!ORDER_STATUSES.includes(status)) throw new HttpError(400, "Holat noto'g'ri");
  res.json(await Order.updateStatus(id, status));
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
