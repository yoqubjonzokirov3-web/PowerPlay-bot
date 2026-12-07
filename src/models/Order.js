import { prisma } from '../database/connection.js';
import { toUsd } from './Product.js';

export const ORDER_STATUSES = ['kutilmoqda', 'yetkazildi'];

const withUser = { user: { select: { id: true, telegramId: true, name: true, username: true, phone: true } } };

const serialize = (o) => (o ? { ...o, total: toUsd(o.total) } : o);

export const Order = {
  async create(data) {
    return serialize(await prisma.order.create({ data, include: withUser }));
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

  async updateStatus(id, status) {
    return serialize(await prisma.order.update({ where: { id: Number(id) }, data: { status }, include: withUser }));
  },

  remove(id) {
    return prisma.order.delete({ where: { id: Number(id) } });
  },

  async stats() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const [total, pending, delivered, revenue, today, customers] = await Promise.all([
      prisma.order.count(),
      prisma.order.count({ where: { status: 'kutilmoqda' } }),
      prisma.order.count({ where: { status: 'yetkazildi' } }),
      prisma.order.aggregate({ _sum: { total: true } }),
      prisma.order.count({ where: { createdAt: { gte: startOfDay } } }),
      prisma.user.count({ where: { orders: { some: {} } } }),
    ]);

    return { total, pending, delivered, revenue: toUsd(revenue._sum.total ?? 0), today, customers };
  },
};
