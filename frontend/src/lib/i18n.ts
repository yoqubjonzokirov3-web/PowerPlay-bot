// ── Mini App matnlari: o'zbek va rus tillari ─────────
// Mahsulot nomlari va tavsiflari backend'dan keladi va tarjima qilinmaydi; kategoriya va ranglar — pastdagi lug'at bilan.

export type Lang = 'uz' | 'ru';
export const LANGS: Lang[] = ['uz', 'ru'];

type Vars = Record<string, string | number>;
type Entry = string | ((v: Vars) => string);

/** Rus tilida son bilan kelishish: 1 товар, 2 товара, 5 товаров */
const ruPlural = (n: number, [one, few, many]: [string, string, string]) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

const uz = {
  // Navigatsiya
  'nav.home': 'Bosh sahifa',
  'nav.catalog': 'Katalog',
  'nav.cart': 'Savatcha',
  'nav.info': "Ma'lumot",
  'nav.profile': 'Profil',

  // Umumiy
  'common.close': 'Yopish',
  'common.decrease': 'Kamaytirish',
  'common.increase': "Ko'paytirish",
  'common.delete': "O'chirish",
  'common.cancel': 'Bekor qilish',
  'common.save': 'Saqlash',
  'common.total': 'Jami',
  'common.all': 'Barchasi',
  'common.lang': 'Til',
  'common.guest': 'Mehmon',
  'common.items': ({ n }) => `${n} ta mahsulot`,
  'common.from': ({ price }) => `${price} dan`,
  'common.networkError': 'Internet aloqasini tekshiring',
  'common.serverError': 'Serverda xatolik',

  // Onboarding
  'ob.skip': "O'tkazib yuborish",
  'ob.next': 'Keyingi',
  'ob.start': 'Boshla',
  'ob.slide': ({ n }) => `Slayd ${n}`,
  'ob.s1.title': 'Telefon yoki gadjetlaringizga ishonchli aksessuar izlayapsizmi?',
  'ob.s1.text': 'Biz sifatli va zamonaviy aksessuarlarni taklif qilamiz.',
  'ob.s1.original': '100% original',
  'ob.s2.title': 'Bu qanday ishlaydi?',
  'ob.s2.text': '1-2-3 qadamda barchasi tayyor.',
  'ob.step1.title': 'Tanlang',
  'ob.step1.text': 'Katalogdan kerakli aksessuarni toping',
  'ob.step2.title': "Savatchaga qo'shing",
  'ob.step2.text': 'Bir bosishda — sahifadan chiqmasdan',
  'ob.step3.title': 'Qabul qiling',
  'ob.step3.text': 'Eshigingizgacha yetkazib beramiz',
  'ob.s3.title': '10,000+ odam allaqachon biz bilan.',
  'ob.s3.text': "Siz ham bizga qo'shiling?",
  'ob.s3.happy': 'mamnun mijozlar',

  // Bosh sahifa
  'home.welcome': 'Xush kelibsiz 👋',
  'home.hello': ({ name }) => `Salom, ${name}!`,
  'home.hero.title': 'Yangi aksessuar tanlash',
  'home.hero.sub': 'Original aksessuarlar · Tez yetkazish',
  'home.hero.cta': 'Tanlash',
  'home.popular': 'Ommabop aksessuarlar',
  'home.categories': 'Kategoriyalar',

  // Katalog
  'catalog.title': 'Katalog',
  'catalog.search': 'Aksessuar qidirish...',
  'catalog.clear': 'Tozalash',
  'catalog.retry': 'Qayta urinish',
  'catalog.back': 'Orqaga',
  'catalog.brands': ({ n }) => `${n} ta brend`,
  'catalog.chooseBrand': 'Brendni tanlang',
  'catalog.results': 'Qidiruv natijalari',
  'catalog.empty.title': 'Hech narsa topilmadi',
  'catalog.empty.text': "Boshqa kategoriya yoki so'z bilan qidirib ko'ring",

  // Mahsulot
  'product.add': "Savatchaga qo'shish",
  'product.addFor': ({ price }) => `Savatchaga qo'shish — ${price}`,
  'product.warranty': ({ w }) => `Kafolat: ${w}`,
  'product.qty': 'Miqdor',
  'product.color': 'Rang',
  'product.colors': ({ n }) => `${n} ta rang`,
  'product.features': 'Afzalliklari',

  // Savatcha
  'cart.title': 'Savatcha',
  'cart.empty.title': "Savatchangiz bo'sh",
  'cart.empty.text': "Katalogdan o'zingizga yoqqan aksessuarni tanlang",
  'cart.empty.cta': "Katalogga o'tish",
  'cart.added': "Savatchaga qo'shildi",
  'cart.reordered': "Mahsulotlar savatchaga qo'shildi",
  'cart.unavailable': "Bu mahsulotlar endi sotuvda yo'q",
  'cart.clear': "Hammasini o'chirish",
  'cart.clearConfirm': "Savatchadagi barcha mahsulotlar o'chirilsinmi?",
  'cart.cleared': 'Savatcha tozalandi',
  'cart.delivery': 'Yetkazib berish',
  'cart.telegramPhone': 'Telegram raqam',
  'cart.savedAddresses': 'Saqlangan manzillar',
  'cart.addressPlaceholder': "Manzil: shahar, ko'cha, uy, mo'ljal",
  'cart.howToGet': 'Qanday olasiz?',
  'cart.courier': 'Yetkazib berish',
  'cart.pickup': "Do'kondan olib ketish",
  'cart.pickupFree': 'Bepul',
  'cart.deliveryNote': "Yetkazib berish narxi manzilga qarab belgilanadi — menejerimiz aniqlashtiradi",
  'cart.catalogTotal': 'Katalog narxi',
  'cart.submit': 'Narxni kelishish',
  'cart.submitting': 'Yuborilmoqda...',
  'cart.afterSubmit': "Hozir to'lov qilinmaydi. Menejerimiz yakuniy narxni siz bilan kelishadi, keyin botda to'lov usulini tanlaysiz",
  'cart.err.phone': 'Telefon raqamingizni kiriting',
  'cart.err.address': 'Yetkazib berish manzilini kiriting yoki joylashuvni aniqlang',

  // To'lov
  'pay.naqd': 'Naqd',

  // Joylashuv
  'loc.detect': 'Joylashuvni aniqlash',
  'loc.detecting': 'Aniqlanmoqda...',
  'loc.detected': 'Joylashuv aniqlandi',
  'loc.redetect': 'Qayta aniqlash',
  'loc.openMap': 'Xaritada ochish',
  'loc.mapHint': "Joylashuvingiz xaritada ko'rinadi",
  'loc.err.unsupported': "Qurilmangiz joylashuvni qo'llab-quvvatlamaydi",
  'loc.err.denied': 'Joylashuvga ruxsat berilmadi',
  'loc.err.settings': "Joylashuvga ruxsat yo'q. Sozlamalardan ruxsat bering.",
  'loc.err.failed': "Joylashuvni aniqlab bo'lmadi",

  // Buyurtma qabul qilindi
  'success.title': "So'rovingiz yuborildi!",
  'success.order': ({ id, total }) => `Buyurtma #${id} — ${total}.`,
  'success.manager': "Menejerimiz tez orada bog'lanib, yakuniy narxni kelishadi 🎧",
  'success.home': 'Bosh sahifaga',

  // Profil
  'profile.title': 'Profil',
  'profile.noPhone': "Raqam qo'shilmagan",
  'profile.orders': 'Buyurtmalar',
  'profile.ordersCount': ({ n }) => `${n} ta`,
  'profile.spent': 'Jami xarid',
  'profile.myOrders': '📜 Mening buyurtmalarim',
  'profile.refresh': 'Yangilash',
  'profile.noOrders.title': "Hali buyurtmalar yo'q",
  'profile.noOrders.text': "Birinchi buyurtmangiz shu yerda ko'rinadi",
  'profile.order': ({ id }) => `Buyurtma #${id}`,
  'profile.reorder': 'Yana shundan buyurtma qilish',
  'profile.catalogPrice': 'Katalog narxi',
  'profile.agreedPrice': 'Kelishilgan narx',
  'profile.som': "so'm",
  'profile.pay': "To'lov qilish",
  'profile.paySent': "To'lov usullari botga yuborildi",
  'profile.payFailed': "Botga xabar yuborib bo'lmadi. Botda /start ni bosing",
  'profile.hint.kutilmoqda': "Menejerimiz narxni kelishish uchun siz bilan bog'lanadi",
  'profile.hint.receipt': "Chekingiz tekshirilmoqda",
  'status.kutilmoqda': 'Narx kelishilmoqda',
  'status.kelishildi': "To'lov kutilmoqda",
  'status.tolandi': "To'landi",
  'status.yetkazildi': 'Topshirildi',
  'status.bekor': 'Bekor qilindi',

  // Manzillar
  'addr.title': '📍 Saqlangan manzillar',
  'addr.add': "Qo'shish",
  'addr.new': 'Yangi manzil',
  'addr.empty.title': 'Hali manzil saqlanmagan',
  'addr.empty.text': 'Buyurtma berganingizda manzil shu yerga avtomatik saqlanadi',
  'addr.name': 'Nomi',
  'addr.home': 'Uy',
  'addr.work': 'Ish',
  'addr.other': 'Boshqa',
  'addr.default': 'Manzil',
  'addr.saved': 'Manzil saqlandi',
  'addr.deleted': "Manzil o'chirildi",
  'addr.err': 'Manzilni kiriting yoki joylashuvni aniqlang',

  // Ma'lumot
  'info.title': "Ma'lumot",
  'info.tagline': 'Telefon va gadjetlar uchun original aksessuarlar',
  'info.about': "Do'kon haqida",
  'info.aboutText':
    "PowerPlay — quloqchin, naushnik, smart soat, kolonka, zaryadlovchi va powerbank kabi aksessuarlar do'koni. Buyurtmani shu yerning o'zida bering — menejerimiz siz bilan bog'lanadi.",
  'info.address': "Do'kon manzili",
  'info.phone': 'Aloqa uchun',
  'info.delivery': 'Yetkazib berish',
  'info.deliveryText': ({ price }) => `Kamida ${price} — narx manzilga qarab belgilanadi`,
  'info.payments': "To'lov turlari",
} satisfies Record<string, Entry>;

export type TKey = keyof typeof uz;

const ru: Record<TKey, Entry> = {
  'nav.home': 'Главная',
  'nav.catalog': 'Каталог',
  'nav.cart': 'Корзина',
  'nav.info': 'Инфо',
  'nav.profile': 'Профиль',

  'common.close': 'Закрыть',
  'common.decrease': 'Уменьшить',
  'common.increase': 'Увеличить',
  'common.delete': 'Удалить',
  'common.cancel': 'Отмена',
  'common.save': 'Сохранить',
  'common.total': 'Итого',
  'common.all': 'Все',
  'common.lang': 'Язык',
  'common.guest': 'Гость',
  'common.items': ({ n }) => `${n} ${ruPlural(Number(n), ['товар', 'товара', 'товаров'])}`,
  'common.from': ({ price }) => `от ${price}`,
  'common.networkError': 'Проверьте подключение к интернету',
  'common.serverError': 'Ошибка сервера',

  'ob.skip': 'Пропустить',
  'ob.next': 'Далее',
  'ob.start': 'Начать',
  'ob.slide': ({ n }) => `Слайд ${n}`,
  'ob.s1.title': 'Ищете надёжные аксессуары для телефона или гаджетов?',
  'ob.s1.text': 'Мы предлагаем качественные и современные аксессуары.',
  'ob.s1.original': '100% оригинал',
  'ob.s2.title': 'Как это работает?',
  'ob.s2.text': 'Всё готово за 3 шага.',
  'ob.step1.title': 'Выберите',
  'ob.step1.text': 'Найдите нужный аксессуар в каталоге',
  'ob.step2.title': 'Добавьте в корзину',
  'ob.step2.text': 'В одно касание — не покидая страницу',
  'ob.step3.title': 'Получите',
  'ob.step3.text': 'Доставим прямо до двери',
  'ob.s3.title': 'Более 10 000 человек уже с нами.',
  'ob.s3.text': 'Присоединяйтесь и вы!',
  'ob.s3.happy': 'довольных клиентов',

  'home.welcome': 'Добро пожаловать 👋',
  'home.hello': ({ name }) => `Привет, ${name}!`,
  'home.hero.title': 'Выберите новый аксессуар',
  'home.hero.sub': 'Оригинальные аксессуары · Быстрая доставка',
  'home.hero.cta': 'Выбрать',
  'home.popular': 'Популярные аксессуары',
  'home.categories': 'Категории',

  'catalog.title': 'Каталог',
  'catalog.search': 'Поиск аксессуаров...',
  'catalog.clear': 'Очистить',
  'catalog.retry': 'Повторить',
  'catalog.back': 'Назад',
  'catalog.brands': ({ n }) => `${n} ${ruPlural(Number(n), ['бренд', 'бренда', 'брендов'])}`,
  'catalog.chooseBrand': 'Выберите бренд',
  'catalog.results': 'Результаты поиска',
  'catalog.empty.title': 'Ничего не найдено',
  'catalog.empty.text': 'Попробуйте другую категорию или запрос',

  'product.add': 'Добавить в корзину',
  'product.addFor': ({ price }) => `В корзину — ${price}`,
  'product.warranty': ({ w }) => `Гарантия: ${w}`,
  'product.qty': 'Количество',
  'product.color': 'Цвет',
  'product.colors': ({ n }) => `${n} ${ruPlural(Number(n), ['цвет', 'цвета', 'цветов'])}`,
  'product.features': 'Преимущества',

  'cart.title': 'Корзина',
  'cart.empty.title': 'Ваша корзина пуста',
  'cart.empty.text': 'Выберите понравившийся аксессуар в каталоге',
  'cart.empty.cta': 'Перейти в каталог',
  'cart.added': 'Добавлено в корзину',
  'cart.reordered': 'Товары добавлены в корзину',
  'cart.unavailable': 'Этих товаров больше нет в продаже',
  'cart.clear': 'Удалить всё',
  'cart.clearConfirm': 'Удалить все товары из корзины?',
  'cart.cleared': 'Корзина очищена',
  'cart.delivery': 'Доставка',
  'cart.telegramPhone': 'Номер Telegram',
  'cart.savedAddresses': 'Сохранённые адреса',
  'cart.addressPlaceholder': 'Адрес: город, улица, дом, ориентир',
  'cart.howToGet': 'Как получите?',
  'cart.courier': 'Доставка',
  'cart.pickup': 'Забрать из магазина',
  'cart.pickupFree': 'Бесплатно',
  'cart.deliveryNote': 'Стоимость доставки зависит от адреса — менеджер уточнит её',
  'cart.catalogTotal': 'Цена по каталогу',
  'cart.submit': 'Согласовать цену',
  'cart.submitting': 'Отправляем...',
  'cart.afterSubmit': 'Сейчас платить не нужно. Менеджер согласует с вами цену, затем вы выберете способ оплаты в боте',
  'cart.err.phone': 'Введите номер телефона',
  'cart.err.address': 'Введите адрес доставки или определите местоположение',

  'pay.naqd': 'Наличные',

  'loc.detect': 'Определить местоположение',
  'loc.detecting': 'Определяем...',
  'loc.detected': 'Местоположение определено',
  'loc.redetect': 'Определить заново',
  'loc.openMap': 'Открыть на карте',
  'loc.mapHint': 'Ваше местоположение появится на карте',
  'loc.err.unsupported': 'Ваше устройство не поддерживает геолокацию',
  'loc.err.denied': 'Доступ к геолокации не предоставлен',
  'loc.err.settings': 'Нет доступа к геолокации. Разрешите его в настройках.',
  'loc.err.failed': 'Не удалось определить местоположение',

  'success.title': 'Запрос отправлен!',
  'success.order': ({ id, total }) => `Заказ #${id} — ${total}.`,
  'success.manager': 'Наш менеджер скоро свяжется и согласует цену 🎧',
  'success.home': 'На главную',

  'profile.title': 'Профиль',
  'profile.noPhone': 'Номер не добавлен',
  'profile.orders': 'Заказы',
  'profile.ordersCount': ({ n }) => `${n}`,
  'profile.spent': 'Сумма покупок',
  'profile.myOrders': '📜 Мои заказы',
  'profile.refresh': 'Обновить',
  'profile.noOrders.title': 'Заказов пока нет',
  'profile.noOrders.text': 'Здесь появится ваш первый заказ',
  'profile.order': ({ id }) => `Заказ #${id}`,
  'profile.reorder': 'Заказать снова',
  'profile.catalogPrice': 'Цена по каталогу',
  'profile.agreedPrice': 'Согласованная цена',
  'profile.som': 'сум',
  'profile.pay': 'Оплатить',
  'profile.paySent': 'Способы оплаты отправлены в бот',
  'profile.payFailed': 'Не удалось отправить сообщение в бот. Нажмите /start в боте',
  'profile.hint.kutilmoqda': 'Менеджер свяжется с вами, чтобы согласовать цену',
  'profile.hint.receipt': 'Ваш чек проверяется',
  'status.kutilmoqda': 'Согласуем цену',
  'status.kelishildi': 'Ждёт оплаты',
  'status.tolandi': 'Оплачен',
  'status.yetkazildi': 'Выдан',
  'status.bekor': 'Отменён',

  'addr.title': '📍 Мои адреса',
  'addr.add': 'Добавить',
  'addr.new': 'Новый адрес',
  'addr.empty.title': 'Пока нет сохранённых адресов',
  'addr.empty.text': 'Адрес сохранится здесь автоматически при оформлении заказа',
  'addr.name': 'Название',
  'addr.home': 'Дом',
  'addr.work': 'Работа',
  'addr.other': 'Другое',
  'addr.default': 'Адрес',
  'addr.saved': 'Адрес сохранён',
  'addr.deleted': 'Адрес удалён',
  'addr.err': 'Введите адрес или определите местоположение',

  'info.title': 'Информация',
  'info.tagline': 'Оригинальные аксессуары для телефонов и гаджетов',
  'info.about': 'О магазине',
  'info.aboutText':
    'PowerPlay — магазин аксессуаров: наушники, смарт-часы, колонки, зарядки и пауэрбанки. Оформите заказ прямо здесь — наш менеджер свяжется с вами.',
  'info.address': 'Адрес магазина',
  'info.phone': 'Телефон',
  'info.delivery': 'Доставка',
  'info.deliveryText': ({ price }) => `От ${price} — стоимость зависит от адреса`,
  'info.payments': 'Способы оплаты',
};

const DICT: Record<Lang, Record<TKey, Entry>> = { uz, ru };

export function translate(lang: Lang, key: TKey, vars: Vars = {}): string {
  const entry = DICT[lang][key] ?? DICT.uz[key];
  return typeof entry === 'function' ? entry(vars) : entry;
}

// ── Kategoriya va rang nomlari (bazada o'zbekcha saqlanadi) ──

const CATEGORY_RU: Record<string, string> = {
  'Simsiz quloqchinlar': 'Беспроводные наушники',
  'Katta quloqchinlar': 'Полноразмерные наушники',
  Kolonkalar: 'Колонки',
  'Smart soatlar': 'Смарт-часы',
  'Fitnes bilaguzuklar': 'Фитнес-браслеты',
  'Smart uzuklar': 'Смарт-кольца',
  Zaryadlovchilar: 'Зарядные устройства',
  Powerbanklar: 'Пауэрбанки',
  Kabellar: 'Кабели',
  Mikrofonlar: 'Микрофоны',
  Gadjetlar: 'Гаджеты',
  "G'iloflar": 'Чехлы',
};

const COLOR_RU: Record<string, string> = {
  Qora: 'Чёрный',
  Oq: 'Белый',
  Kumush: 'Серебристый',
  Kulrang: 'Серый',
  "Ko'k": 'Синий',
  Qizil: 'Красный',
  Pushti: 'Розовый',
  Binafsha: 'Фиолетовый',
  Yashil: 'Зелёный',
  Oltin: 'Золотой',
  Jigarrang: 'Коричневый',
  Sariq: 'Жёлтый',
  "To'q sariq": 'Оранжевый',
  Bej: 'Бежевый',
  Xaki: 'Хаки',
  Yalpiz: 'Мятный',
  Titan: 'Титановый',
};

export const categoryLabel = (name: string, lang: Lang) => (lang === 'ru' ? CATEGORY_RU[name] ?? name : name);
export const colorLabel = (name: string, lang: Lang) => (lang === 'ru' ? COLOR_RU[name] ?? name : name);

/** Telegram tili bo'yicha boshlang'ich til: rus/ukrain/belarus/qozoq → ru, qolganlari → uz */
export function detectLang(code?: string | null): Lang {
  return code && /^(ru|uk|be|kk)/i.test(code) ? 'ru' : 'uz';
}
