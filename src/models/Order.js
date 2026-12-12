import { prisma } from '../database/connection.js';
import { toUsd } from './Product.js';

/** Yangi → Narx kelishildi → To'landi → Topshirildi (yoki Bekor qilindi) */
export const ORDER_STATUSES = ['kutilmoqda', 'kelishildi', 'tolandi', 'yetkazildi', 'bekor'];

/** Pul tushgan buyurtmalar — tushum faqat shulardan hisoblanadi */
const PAID_STATUSES = ['tolandi', 'yetkazildi'];

export const CASH = 'naqd';

const withUser = { user: { select: { id: true, telegramId: true, name: true, username: true, phone: true } } };

const usdOrNull = (v) => (v === null || v === undefined ? null : toUsd(v));

const serialize = (o) => {
  if (!o) return o;
  // Telegram file_id tashqariga chiqmaydi — chek alohida endpoint orqali ochiladi
  const { receiptFileId, ...rest } = o;
  return {
    ...rest,
    total: toUsd(o.total),
    agreedTotal: usdOrNull(o.agreedTotal),
    agreedDelivery: usdOrNull(o.agreedDelivery),
    hasReceipt: Boolean(receiptFileId),
  };
};

export const Order = {
  async create(data) {
    return serialize(await prisma.order.create({ data, include: withUser }));
  },

  async findById(id) {
    return serialize(await prisma.order.findUnique({ where: { id: Number(id) }, include: withUser }));
  },

  async findByUser(userId, take = 30) {
    const rows = await prisma.order.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take });
    return rows.map(serialize);
  },

  async findAll({ status, take = 200 } = {}) {
    const rows = await prisma.order.findMany({
      where: status && ORDER_STATUSES.includes(status) ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
      include: withUser,
      take,
    });
    return rows.map(serialize);
  },

  /** Mijozning chek kutilayotgan buyurtmalari (narxi kelishilgan, naqd emas) */
  async awaitingReceipt(telegramId) {
    const rows = await prisma.order.findMany({
      where: { status: 'kelishildi', paymentMethod: { not: CASH }, user: { telegramId: String(telegramId) } },
      orderBy: { id: 'desc' },
      include: withUser,
      take: 10,
    });
    return rows.map(serialize);
  },

  /** Chekning Telegram fayli: { fileId, kind } yoki null */
  async receipt(id) {
    const row = await prisma.order.findUnique({
      where: { id: Number(id) },
      select: { receiptFileId: true, receiptKind: true },
    });
    return row?.receiptFileId ? { fileId: row.receiptFileId, kind: row.receiptKind } : null;
  },

  /**
   * Faqat `where` sharti hali ham to'g'ri bo'lsa yangilaydi (ikki admin bir vaqtda bossa ham bitta o'tadi).
   * Shart bajarilmasa — null.
   */
  async updateWhere(id, where, data) {
    const { count } = await prisma.order.updateMany({ where: { id: Number(id), ...where }, data });
    return count ? this.findById(id) : null;
  },

  remove(id) {
    return prisma.order.delete({ where: { id: Number(id) } });
  },

  async stats() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const paid = { status: { in: PAID_STATUSES } };
    const [total, byStatus, receipts, agreedSum, catalogSum, today, customers] = await Promise.all([
      prisma.order.count(),
      prisma.order.groupBy({ by: ['status'], _count: { _all: true } }),
      prisma.order.count({ where: { status: 'kelishildi', receiptFileId: { not: null } } }),
      prisma.order.aggregate({ _sum: { agreedTotal: true }, where: paid }),
      // Kelishuv tizimidan oldingi buyurtmalarda kelishilgan narx yo'q — katalog summasi olinadi
      prisma.order.aggregate({ _sum: { total: true }, where: { ...paid, agreedTotal: null } }),
      prisma.order.count({ where: { createdAt: { gte: startOfDay } } }),
      prisma.user.count({ where: { orders: { some: {} } } }),
    ]);

    const count = (status) => byStatus.find((r) => r.status === status)?._count._all ?? 0;
    return {
      total,
      pending: count('kutilmoqda'),
      agreed: count('kelishildi'),
      receipts,
      paid: count('tolandi'),
      delivered: count('yetkazildi'),
      revenue: toUsd(Number(agreedSum._sum.agreedTotal ?? 0) + Number(catalogSum._sum.total ?? 0)),
      today,
      customers,
    };
  },
};
