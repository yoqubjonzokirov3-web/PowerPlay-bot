import { prisma } from '../database/connection.js';

const PAYMENT_KEY = 'payment';
const EMPTY_PAYMENT = { cardNumber: '', cardHolder: '', usdRate: null };

/** Do'kon sozlamalari — admin panelda kiritiladi */
export const Setting = {
  /** { cardNumber: 16 raqam yoki '', cardHolder, usdRate: 1 USD necha so'm yoki null } */
  async payment() {
    const row = await prisma.setting.findUnique({ where: { key: PAYMENT_KEY } });
    return { ...EMPTY_PAYMENT, ...row?.value };
  },

  async savePayment(value) {
    await prisma.setting.upsert({
      where: { key: PAYMENT_KEY },
      update: { value },
      create: { key: PAYMENT_KEY, value },
    });
    return value;
  },
};
