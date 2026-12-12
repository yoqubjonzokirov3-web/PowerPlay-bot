import { InlineKeyboard } from 'grammy';
import config from '../config/default.js';
import { CASH } from '../models/Order.js';
import { escapeHtml, groupDigits, prettyCard, prettyPhone, usd } from '../utils/format.js';

/**
 * Buyurtma bo'yicha bot xabarlari. Har bir funksiya { text, keyboard } qaytaradi.
 * Mijoz xabarlari uz/ru (order.lang), admin xabarlari faqat o'zbekcha.
 */

export const PICKUP = 'olib_ketish';

/** Telegram xabari 4096 belgidan oshmasligi uchun */
const MAX_ITEMS = 25;

const pick = (order, uz, ru) => (order.lang === 'ru' ? ru : uz);
const isPickup = (order) => order.deliveryType === PICKUP;
const methodLabel = (id) => config.shop.paymentMethods.find((m) => m.id === id)?.label ?? 'Karta';
const phoneLines = () => config.shop.phones.map((p) => `📞 ${prettyPhone(p)}`);
const lines = (list) => list.filter((l) => l !== null).join('\n');

const itemLines = (order, { withPrice = true } = {}) => [
  ...order.items
    .slice(0, MAX_ITEMS)
    .map(
      (it) =>
        `• ${escapeHtml(it.name)}${it.color ? ` · ${escapeHtml(it.color)}` : ''} × ${it.qty}${withPrice ? ` — ${usd(it.price * it.qty)}` : ''}`,
    ),
  order.items.length > MAX_ITEMS ? `… +${order.items.length - MAX_ITEMS}` : null,
];

/** "$130 (1 690 000 so'm)" */
const agreedSum = (order, lang = order.lang) => {
  const som = order.agreedSom ? ` (${groupDigits(order.agreedSom)} ${lang === 'ru' ? 'сум' : "so'm"})` : '';
  return `${usd(order.agreedTotal)}${som}`;
};

// ── Mijozga ──────────────────────────────────────────

export const requestReceived = (o) => ({
  text: lines([
    pick(o, "📩 <b>So'rovingiz qabul qilindi!</b>", '📩 <b>Ваш запрос принят!</b>'),
    pick(o, `Buyurtma #${o.id}`, `Заказ #${o.id}`),
    '',
    ...itemLines(o),
    '',
    pick(
      o,
      `Katalog narxi: <b>${usd(o.total)}</b>${isPickup(o) ? '' : ' (yetkazish bilan)'}`,
      `Цена по каталогу: <b>${usd(o.total)}</b>${isPickup(o) ? '' : ' (с доставкой)'}`,
    ),
    '',
    pick(
      o,
      "Menejerimiz tez orada siz bilan bog'lanib, yakuniy narxni kelishadi 🎧 Hozircha to'lov qilish shart emas.",
      'Наш менеджер скоро свяжется с вами и согласует окончательную цену 🎧 Платить пока не нужно.',
    ),
  ]),
});

export const priceAgreed = (o) => {
  const keyboard = new InlineKeyboard();
  config.shop.paymentMethods.filter((m) => m.id !== CASH).forEach((m) => keyboard.text(`💳 ${m.label}`, `pay:${o.id}:${m.id}`));
  keyboard.row().text(pick(o, "🏪 Do'konda naqd", '🏪 Наличными в магазине'), `pay:${o.id}:${CASH}`);

  return {
    text: lines([
      pick(o, '🤝 <b>Narx kelishildi!</b>', '🤝 <b>Цена согласована!</b>'),
      pick(o, `Buyurtma #${o.id}`, `Заказ #${o.id}`),
      '',
      ...itemLines(o, { withPrice: false }),
      '',
      `💰 ${o.agreedTotal < o.total ? `<s>${usd(o.total)}</s> ` : ''}<b>${agreedSum(o)}</b>`,
      o.agreedDelivery
        ? pick(o, `🚚 Shundan yetkazib berish: ${usd(o.agreedDelivery)}`, `🚚 В том числе доставка: ${usd(o.agreedDelivery)}`)
        : null,
      '',
      pick(o, "To'lov usulini tanlang 👇", 'Выберите способ оплаты 👇'),
    ]),
    keyboard,
  };
};

export const cardPayment = (o, { cardNumber, cardHolder }) => {
  const keyboard = new InlineKeyboard();
  if (cardNumber) keyboard.copyText(pick(o, '📋 Karta raqamini nusxalash', '📋 Скопировать номер карты'), cardNumber).row();
  if (cardNumber && o.agreedSom) {
    keyboard.copyText(pick(o, '📋 Summani nusxalash', '📋 Скопировать сумму'), String(o.agreedSom)).row();
  }
  keyboard.text(pick(o, "↩️ Boshqa to'lov usuli", '↩️ Другой способ оплаты'), `menu:${o.id}`);

  const label = methodLabel(o.paymentMethod);
  const card = cardNumber
    ? [
        `💳 ${pick(o, 'Karta', 'Карта')}: <code>${prettyCard(cardNumber)}</code>`,
        cardHolder ? `👤 ${pick(o, 'Egasi', 'Владелец')}: <b>${escapeHtml(cardHolder)}</b>` : null,
        '',
        pick(o, `1. ${label} orqali shu kartaga pul o'tkazing.`, `1. Переведите сумму на эту карту через ${label}.`),
        pick(o, '2. Chek rasmini (skrinshot) shu yerga, botga yuboring.', '2. Отправьте фото или скриншот чека сюда, в бот.'),
        '',
        pick(o, "Chekni tekshirib, to'lovni tasdiqlaymiz ✅", 'Мы проверим чек и подтвердим оплату ✅'),
      ]
    : [
        '',
        pick(
          o,
          "Menejerimiz karta raqamini tez orada sizga yuboradi. To'lovdan keyin chek rasmini shu yerga yuboring.",
          'Менеджер скоро пришлёт вам номер карты. После оплаты отправьте фото чека сюда.',
        ),
      ];

  return {
    text: lines([
      `<b>${pick(o, 'Buyurtma', 'Заказ')} #${o.id} — ${label}</b>`,
      '',
      `💰 ${pick(o, "To'lov summasi", 'Сумма к оплате')}: <b>${agreedSum(o)}</b>`,
      ...card,
    ]),
    keyboard,
  };
};

export const cashPayment = (o) => ({
  text: lines([
    pick(o, `<b>Buyurtma #${o.id} — do'konda naqd</b>`, `<b>Заказ #${o.id} — наличными в магазине</b>`),
    '',
    `💰 ${pick(o, "To'lov summasi", 'Сумма к оплате')}: <b>${agreedSum(o)}</b>`,
    `📍 ${escapeHtml(config.shop.address)}`,
    ...phoneLines(),
    '',
    pick(
      o,
      `Do'konga kelib, buyurtma raqamini ayting: <b>#${o.id}</b>`,
      `Приходите в магазин и назовите номер заказа: <b>#${o.id}</b>`,
    ),
  ]),
  keyboard: new InlineKeyboard()
    .url(pick(o, '🗺 Xaritada ochish', '🗺 Открыть на карте'), config.shop.mapUrl)
    .row()
    .text(pick(o, "↩️ Boshqa to'lov usuli", '↩️ Другой способ оплаты'), `menu:${o.id}`),
});

export const receiptReceived = (o) => ({
  text: pick(
    o,
    `🧾 Chek qabul qilindi (buyurtma #${o.id}). Tekshirib, tez orada tasdiqlaymiz.`,
    `🧾 Чек получен (заказ #${o.id}). Проверим и скоро подтвердим оплату.`,
  ),
});

export const receiptRejected = (o) => ({
  text: lines([
    pick(o, `⚠️ <b>Buyurtma #${o.id}: to'lov topilmadi</b>`, `⚠️ <b>Заказ #${o.id}: оплата не найдена</b>`),
    '',
    pick(
      o,
      "Yuborgan chekingiz bo'yicha pul kartamizga tushmagan. O'tkazmani tekshirib, to'g'ri chek rasmini qayta yuboring yoki bizga qo'ng'iroq qiling:",
      'По отправленному чеку деньги на карту не поступили. Проверьте перевод и отправьте верный чек ещё раз или позвоните нам:',
    ),
    ...phoneLines(),
  ]),
});

const STATUS_LINES = {
  tolandi: (o) => [
    pick(o, "✅ <b>To'lovingiz tasdiqlandi!</b>", '✅ <b>Оплата подтверждена!</b>'),
    `${pick(o, 'Buyurtma', 'Заказ')} #${o.id} — ${agreedSum(o)}`,
    '',
    isPickup(o)
      ? pick(
          o,
          `Buyurtmani do'kondan olib ketishingiz mumkin: ${config.shop.address}`,
          `Заказ можно забрать в магазине: ${config.shop.address}`,
        )
      : pick(o, 'Buyurtmangizni tez orada yetkazib beramiz 🚚', 'Скоро доставим ваш заказ 🚚'),
  ],
  yetkazildi: (o) => [
    pick(o, `🎉 <b>Buyurtma #${o.id} topshirildi!</b>`, `🎉 <b>Заказ #${o.id} выдан!</b>`),
    '',
    pick(o, `Xaridingiz uchun rahmat! ${config.shop.name} 💙`, `Спасибо за покупку! ${config.shop.name} 💙`),
  ],
  bekor: (o) => [
    pick(o, `❌ <b>Buyurtma #${o.id} bekor qilindi</b>`, `❌ <b>Заказ #${o.id} отменён</b>`),
    '',
    pick(o, "Savollaringiz bo'lsa, bizga qo'ng'iroq qiling:", 'Если есть вопросы, позвоните нам:'),
    ...phoneLines(),
  ],
};

export const statusChanged = (o) => ({ text: lines(STATUS_LINES[o.status](o)) });

// ── Adminlarga ───────────────────────────────────────

const customerLines = (o) => [
  `👤 ${escapeHtml(o.user.name)}${o.user.username ? ` (@${escapeHtml(o.user.username)})` : ''}`,
  o.user.phone ? `📞 ${escapeHtml(o.user.phone)}` : null,
];

/** `chat: false` — mijozning maxfiylik sozlamasi "yozish" tugmasini taqiqlagan holat uchun */
const withAdminButtons = (keyboard, o, { panelLabel, chat = true }) => {
  if (chat) {
    keyboard.url('💬 Mijozga yozish', o.user.username ? `https://t.me/${o.user.username}` : `tg://user?id=${o.user.telegramId}`).row();
  }
  if (config.webAppUrl.startsWith('https://')) keyboard.webApp(panelLabel, `${config.webAppUrl}/admin?order=${o.id}`);
  return keyboard;
};

const OPEN_PANEL = '📋 Admin panelda ochish';

export const adminNewOrder = (o, opts = {}) => ({
  text: lines([
    `🆕 <b>Yangi so'rov #${o.id}</b> — narx kelishilmagan`,
    '',
    ...itemLines(o),
    '',
    `💵 Katalog narxi: <b>${usd(o.total)}</b>${isPickup(o) ? '' : ' (yetkazish bilan)'}`,
    isPickup(o) ? "🏪 Do'kondan olib ketadi" : `🚚 Yetkazish: ${escapeHtml(o.location)}`,
    !isPickup(o) && o.latitude !== null ? `🗺 https://maps.google.com/?q=${o.latitude},${o.longitude}` : null,
    '',
    ...customerLines(o),
  ]),
  keyboard: withAdminButtons(new InlineKeyboard(), o, { panelLabel: '💵 Kelishilgan narxni kiritish', ...opts }),
});

export const adminCashChosen = (o, opts = {}) => ({
  text: lines([
    `🏪 <b>Buyurtma #${o.id}</b>: mijoz do'konga kelib naqd to'laydi`,
    `💰 ${agreedSum(o, 'uz')}`,
    '',
    ...customerLines(o),
  ]),
  keyboard: withAdminButtons(new InlineKeyboard().text('✅ Pul olindi', `ok:${o.id}`).row(), o, { panelLabel: OPEN_PANEL, ...opts }),
});

export const adminCardMissing = (o, opts = {}) => ({
  text: lines([
    `⚠️ <b>Buyurtma #${o.id}</b>: mijoz ${methodLabel(o.paymentMethod)} tanladi, lekin karta raqami kiritilmagan!`,
    '',
    "Admin panel → To'lov sozlamalari bo'limida kartani kiriting va raqamni mijozga yuboring.",
    '',
    ...customerLines(o),
  ]),
  keyboard: withAdminButtons(new InlineKeyboard(), o, { panelLabel: OPEN_PANEL, ...opts }),
});

export const adminReceipt = (o, opts = {}) => ({
  text: lines([
    `🧾 <b>Chek keldi — buyurtma #${o.id}</b>`,
    `💰 ${agreedSum(o, 'uz')} · ${methodLabel(o.paymentMethod)}`,
    '',
    ...customerLines(o),
    '',
    'Avval pul kartaga tushganini tekshiring, keyin tasdiqlang.',
  ]),
  keyboard: withAdminButtons(
    new InlineKeyboard().text('✅ Pul tushdi', `ok:${o.id}`).text('❌ Pul tushmagan', `bad:${o.id}`).row(),
    o,
    { panelLabel: OPEN_PANEL, ...opts },
  ),
});
