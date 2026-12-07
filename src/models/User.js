import { prisma } from '../database/connection.js';

const fullName = (tg) => [tg.first_name, tg.last_name].filter(Boolean).join(' ').trim() || 'Mijoz';

export const User = {
  findByTelegramId(telegramId) {
    return prisma.user.findUnique({ where: { telegramId: String(telegramId) } });
  },

  upsertFromTelegram(tgUser, extra = {}) {
    const telegramId = String(tgUser.id);
    const data = { name: fullName(tgUser), username: tgUser.username ?? null, ...extra };
    return prisma.user.upsert({
      where: { telegramId },
      update: data,
      create: { telegramId, ...data },
    });
  },

  updatePhone(telegramId, phone) {
    return prisma.user.update({ where: { telegramId: String(telegramId) }, data: { phone } });
  },
};
