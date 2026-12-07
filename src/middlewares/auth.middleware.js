import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import config from '../config/default.js';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function verifyInitData(initData, botToken) {
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash) return null;
  params.delete('hash');

  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([k, v]) => `${k}=${v}`)
    .join('\n');

  const secret = crypto.createHmac('sha256', 'WebAppData').update(botToken).digest();
  const calculated = crypto.createHmac('sha256', secret).update(dataCheckString).digest('hex');

  const a = Buffer.from(calculated, 'hex');
  const b = Buffer.from(hash, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  const authDate = Number(params.get('auth_date'));
  if (!authDate || Date.now() / 1000 - authDate > config.auth.initDataMaxAgeSec) return null;

  try {
    return JSON.parse(params.get('user') || 'null');
  } catch {
    return null;
  }
}

// Dev-auth faqat to'g'ridan-to'g'ri localhost'dan kelgan so'rovlarda (proxy/tunnel orqali emas)
const isLocalHost = (req) =>
  /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(req.headers.host || '') &&
  !req.headers['x-forwarded-for'] &&
  !req.headers['x-forwarded-host'];

function resolveTelegramUser(req) {
  const initData = req.get('x-telegram-init-data') || '';
  if (initData) {
    const user = verifyInitData(initData, config.bot.token);
    if (user?.id) return user;
    throw new HttpError(401, "Telegram ma'lumotlari tasdiqlanmadi");
  }
  if (config.auth.devAuth && isLocalHost(req)) {
    return { id: config.auth.devTelegramId, first_name: 'Test', last_name: 'Mijoz', username: 'test_mijoz', isDev: true };
  }
  return null;
}

export function telegramAuth(req, _res, next) {
  const user = resolveTelegramUser(req);
  if (!user) return next(new HttpError(401, "Mini App'ni Telegram orqali oching"));
  req.tgUser = user;
  next();
}

export function optionalTelegramAuth(req, _res, next) {
  try {
    req.tgUser = resolveTelegramUser(req);
  } catch {
    req.tgUser = null;
  }
  next();
}

export function signAdminToken(username) {
  return jwt.sign({ sub: username, role: 'admin' }, config.admin.jwtSecret, { expiresIn: config.admin.tokenTtl });
}

export function adminAuth(req, _res, next) {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return next(new HttpError(401, 'Avtorizatsiya talab qilinadi'));
  try {
    const payload = jwt.verify(token, config.admin.jwtSecret);
    if (payload.role !== 'admin') throw new Error('role');
    req.admin = payload;
    next();
  } catch {
    next(new HttpError(401, 'Sessiya muddati tugagan, qayta kiring'));
  }
}

export function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}
