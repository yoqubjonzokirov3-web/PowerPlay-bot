import { info as i, amoled, battery, battery2, GPS, NO_GPS, HEALTH, ECG, SWIM5, SWIM10, water, weight, ANDROID, BOTH_OS, NO_SUB, play, bt } from './helpers.js';

const NO_SCREEN = ['Ekransiz — chalg\'itmaydi', 'Без экрана — не отвлекает'];
const PD = ['USB-C Power Delivery', 'USB-C Power Delivery'];
const ports = (n, uz, ru) => [`${n} ta port: ${uz}`, `${n} порта: ${ru}`];
const THREE_PORTS = ports(3, '1 USB-C va 2 USB-A', '1 USB-C и 2 USB-A');
const LED = ["Zaryad darajasini ko'rsatuvchi chiroqlar", 'Индикаторы уровня заряда'];
const mah = (uz, ru) => [`${uz} mAh`, `${ru ?? uz} мА·ч`];
const SFC = ['Super Fast Charging 25 W (PPS)', 'Super Fast Charging 25 Вт (PPS)'];
const NO_CABLE = ['Kabel alohida sotiladi', 'Кабель продаётся отдельно'];

export const bands = {
  'huawei-band-11': i(
    "17 g yengil bilaguzuk — qo'lda borligini sezmaysiz. Uyqu va kayfiyatni kuzatadi, ikki haftagacha zaryadsiz ishlaydi. Sog'liqni endi kuzatishni boshlaganlar uchun.",
    'Браслет весом 17 г — почти не чувствуется на руке. Следит за сном и настроением, работает до двух недель без зарядки. Для тех, кто только начинает следить за здоровьем.',
    amoled(1.62, 1500), battery2(14, 8), ["100 ga yaqin mashg'ulot turi", 'Около 100 видов тренировок'], ['Uyqu va kayfiyat tahlili', 'Анализ сна и настроения'], SWIM5, weight(17), BOTH_OS),
  'huawei-band-11-pro': i(
    "Band 11'ning kuchaytirilgan modeli: o'z GPS'i bor, shuning uchun yugurishga telefonsiz chiqasiz. Alyuminiy korpus, yorqinroq ekran va yurak ritmi buzilishini (aritmiya) tahlil qilish qo'shilgan.",
    'Усиленная версия Band 11: есть собственный GPS, поэтому на пробежку можно выходить без телефона. Добавлены алюминиевый корпус, более яркий экран и анализ аритмии.',
    GPS, amoled(1.62, 2000), battery2(14, 8), ['Aritmiya tahlili', 'Анализ аритмии'], ['Alyuminiy korpus, 18 g', 'Алюминиевый корпус, 18 г'], SWIM5),
  'samsung-galaxy-fit3': i(
    "Samsung telefoni borlar uchun hamyonbop bilaguzuk: katta 1.6″ ekran, alyuminiy korpus va 13 kungacha batareya. Qadam, uyqu va mashg'ulotlar Samsung Health ilovasida yig'iladi.",
    'Доступный браслет для владельцев Samsung: большой экран 1,6″, алюминиевый корпус и до 13 дней работы. Шаги, сон и тренировки собираются в приложении Samsung Health.',
    amoled(1.6), battery(13), ['Alyuminiy korpus, 18.5 g', 'Алюминиевый корпус, 18,5 г'], ['Samsung Health ilovasi', 'Приложение Samsung Health'], bt('5.3'), ANDROID),
  'xiaomi-smart-band-11': i(
    "Xiaomi'ning mashhur bilaguzugining yangi avlodi: 9.99 mm yupqa, 15.58 g yengil va atrofi ingichka ramkali AMOLED ekran. 150 dan ortiq sport rejimi va uyqu bo'yicha maslahatlar bor.",
    'Новое поколение популярного браслета Xiaomi: толщина 9,99 мм, вес 15,58 г и AMOLED-экран с тонкими рамками. Более 150 спортивных режимов и советы по улучшению сна.',
    amoled(1.72, 1500), ['150+ sport rejimi', '150+ спортивных режимов'], ['Uyqu tahlili va maslahatlar', 'Анализ сна и рекомендации'], ['Alyuminiy korpus, 15.58 g', 'Алюминиевый корпус, 15,58 г'], SWIM5, bt('5.4'), BOTH_OS),
  'xiaomi-smart-band-10-pro': i(
    "Soatdek katta ekranli, lekin bilaguzukdek yengil model: 1.74″ AMOLED, 2000 nit. Bildirishnomalarni o'qish oddiy Band'dan ancha qulay, batareya esa uch haftagacha yetadi.",
    'Экран большой, как у часов, а вес — как у браслета: AMOLED 1,74″, 2000 нит. Читать уведомления гораздо удобнее, чем на обычном Band, а батареи хватает до трёх недель.',
    amoled(1.74, 2000), ['60 Hz silliq ekran', 'Плавный экран 60 Гц'], battery(21), ['350 mAh batareya', 'Батарея 350 мА·ч'], HEALTH, SWIM5),
  'xiaomi-smart-band-10-ceramic': i(
    "Smart Band 10'ning sovg'abop versiyasi: korpusi silliq keramikadan, tasmasi yumshoq ftorkauchukdan. Taqinchoqdek ko'rinadi, ichida esa to'liq fitnes bilaguzuk imkoniyatlari.",
    'Подарочная версия Smart Band 10: корпус из гладкой керамики и мягкий ремешок из фторкаучука. Выглядит как украшение, а внутри — полноценный фитнес-браслет.',
    ['Keramika korpus', 'Керамический корпус'], amoled(1.72, 1500), ['Ftorkauchuk tasma', 'Ремешок из фторкаучука'], ["Taxminan 1 soatda to'liq zaryad", 'Полная зарядка примерно за 1 час'], SWIM5, weight(23.05)),
  'whoop-5-peak': i(
    "Professional sportchilar ishlatadigan ekransiz treker: uyqu, yuklama va tiklanishni 24 soat o'lchab, bugun qancha mashq qilish kerakligini aytadi. Peak darajasida Healthspan — biologik yoshingiz bahosi ham bor.",
    'Трекер без экрана, которым пользуются профессиональные спортсмены: круглосуточно измеряет сон, нагрузку и восстановление и подсказывает, сколько тренироваться сегодня. На уровне Peak есть Healthspan — оценка биологического возраста.',
    NO_SCREEN, ['Tiklanish, uyqu va yuklama tahlili', 'Анализ восстановления, сна и нагрузки'], ['Healthspan va stress monitori', 'Healthspan и монитор стресса'], ['Batareya 14+ kun', 'Более 14 дней работы'], ['WHOOP obunasi bilan ishlaydi', 'Работает по подписке WHOOP']),
  'whoop-mg-life': i(
    "WHOOP'ning yuqori modeli: 5.0 Peak'dagi hamma narsa va qo'shimcha EKG hamda qon bosimi ko'rsatkichlari. Yurak sog'lig'ini jiddiy kuzatadiganlar uchun.",
    'Старшая модель WHOOP: всё, что есть в 5.0 Peak, плюс ЭКГ и оценка артериального давления. Для тех, кто серьёзно следит за сердцем.',
    ECG, ["Qon bosimi bahosi (tonometr bilan sozlanadi)", 'Оценка давления (калибровка тонометром)'], ['Healthspan, tiklanish va uyqu tahlili', 'Healthspan, анализ восстановления и сна'], ['Batareya 14+ kun', 'Более 14 дней работы'], NO_SCREEN, ['WHOOP Life obunasi bilan ishlaydi', 'Работает по подписке WHOOP Life']),
  'garmin-cirqa': i(
    "Garmin'ning ekransiz bilaguzugi: mashg'ulot, uyqu va tiklanishni jim o'lchab, natijani Garmin Connect ilovasida ko'rsatadi. WHOOP'dan farqi — oylik obuna talab qilmaydi.",
    'Браслет Garmin без экрана: незаметно отслеживает тренировки, сон и восстановление и показывает результат в приложении Garmin Connect. В отличие от WHOOP, не требует подписки.',
    NO_SCREEN, battery(10), NO_SUB, HEALTH, ["80 ga yaqin mashg'ulot turi", 'Около 80 видов тренировок'], NO_GPS, SWIM5),
  'google-fitbit-air': i(
    "Google'ning juda yengil ekransiz trekeri: tasmasi bilan atigi 12 g. Yurak urishi, uyqu va qonda kislorodni o'lchab, Google Health ilovasida tushunarli qilib ko'rsatadi. 5 daqiqa zaryad bir kunga yetadi.",
    'Очень лёгкий трекер Google без экрана: всего 12 г вместе с ремешком. Измеряет пульс, сон и кислород в крови и понятно показывает всё в приложении Google Health. 5 минут зарядки хватает на день.',
    NO_SCREEN, battery(7), ['5 daqiqa zaryad — 1 kun', '5 минут зарядки — 1 день'], HEALTH, ['50 m gacha suvga chidamli', 'Водозащита до 50 м'], BOTH_OS, weight(12)),
  'amazfit-helio-strap': i(
    "Mashq qiladiganlar uchun ekransiz bilaguzuk: BioTracker 6.0 datchigi yurak urishini uzluksiz o'lchaydi, Zepp ilovasi esa tiklanish va yuklamani hisoblaydi. Hamma funksiyalari obunasiz ochiq.",
    'Браслет без экрана для тех, кто тренируется: датчик BioTracker 6.0 непрерывно измеряет пульс, а приложение Zepp считает восстановление и нагрузку. Все функции доступны без подписки.',
    NO_SCREEN, ['BioTracker 6.0 datchigi', 'Датчик BioTracker 6.0'], battery(10), NO_SUB, SWIM5, weight(20), BOTH_OS),
};

export const rings = {
  'oura-ring-4': i(
    "Eng mashhur smart uzuklardan biri: ichi ham, tashi ham titan. Barmoqda oddiy uzukdek turadi, lekin uyqu, stress, yurak va ayollar siklini kuzatadi. Datchiklari barmoqqa o'zi moslashadi.",
    'Одно из самых известных смарт-колец: титан и снаружи, и внутри. Выглядит как обычное украшение, но следит за сном, стрессом, сердцем и женским циклом. Датчики сами подстраиваются под палец.',
    ["To'liq titan korpus", 'Полностью титановый корпус'], ['Batareya 5–8 kun', '5–8 дней работы'], ['Smart Sensing — aniq o\'lchash', 'Smart Sensing — точные измерения'], ['Uyqu, stress va yurak tahlili', 'Анализ сна, стресса и сердца'], BOTH_OS, ["To'liq imkoniyatlari Oura obunasi bilan", 'Полный функционал — по подписке Oura']),
  'amazfit-helio-ring': i(
    "Sportchilar uchun titan smart uzuk: kechasi uyqu va tiklanishni o'lchab, ertalab qanchalik tayyorligingizni ko'rsatadi. 4 g dan yengil, Oura'dan arzonroq va obunasiz ishlaydi.",
    'Титановое смарт-кольцо для спортсменов: ночью измеряет сон и восстановление, а утром показывает вашу готовность. Легче 4 г, дешевле Oura и работает без подписки.',
    ['Titan korpus, 4 g dan yengil', 'Титановый корпус, менее 4 г'], battery(4), ['Uyqu va tiklanish tahlili', 'Анализ сна и восстановления'], SWIM10, NO_SUB, ["Zepp ilovasi (iPhone va Android)", 'Приложение Zepp (iPhone и Android)']),
};

export const chargers = {
  'apple-35w-dual-usb-c': i(
    "Apple'ning ikki portli original adapteri: iPhone va Apple Watch'ni yoki MacBook Air'ni bittada zaryadlaysiz. Ikkala port band bo'lsa, 35 W quvvat o'zi taqsimlanadi. Safarga bitta adapter yetadi.",
    'Оригинальный адаптер Apple с двумя портами: одновременно заряжает, например, iPhone и Apple Watch, подходит и для MacBook Air. Если заняты оба порта, 35 Вт распределяются автоматически. В поездке хватит одного адаптера.',
    ['2 ta USB-C port', '2 порта USB-C'], ['Jami 35 W, portlar orasida bo\'linadi', 'Всего 35 Вт, делятся между портами'], ['iPhone, iPad, Watch, AirPods, MacBook Air', 'iPhone, iPad, Watch, AirPods, MacBook Air'], ['Ixcham korpus', 'Компактный корпус'], NO_CABLE),
  'apple-40w-dynamic': i(
    "iPhone 17 uchun eng tez original adapter: taxminan 20 daqiqada 50% zaryad beradi. Oddiy holatda 40 W, kerak paytda qisqa muddatga 60 W gacha ko'tariladi.",
    'Быстрый оригинальный адаптер для iPhone 17: около 50% заряда за 20 минут. Обычно выдаёт 40 Вт, а при необходимости кратковременно поднимается до 60 Вт.',
    ['40 W, qisqa muddat 60 W gacha', '40 Вт, кратковременно до 60 Вт'], ['iPhone 17: ~20 daqiqada 50%', 'iPhone 17: 50% примерно за 20 минут'], ['iPhone Air: ~30 daqiqada 50%', 'iPhone Air: 50% примерно за 30 минут'], ['1 ta USB-C port', '1 порт USB-C'], NO_CABLE),
  'samsung-25w-adapter': i(
    "Galaxy telefonlari uchun original tezkor adapter. Super Fast Charging bilan 25 W beradi, boshqa USB-C telefon va quloqchinlarni ham zaryadlaydi. Telefon qutisida adapter bo'lmasa — eng to'g'ri tanlov.",
    'Оригинальный быстрый адаптер для Galaxy. Выдаёт 25 Вт с Super Fast Charging, заряжает и другие телефоны и наушники с USB-C. Лучший выбор, если в коробке телефона не было адаптера.',
    SFC, ['USB-C port', 'Порт USB-C'], ['USB PD 3.0 — boshqa brendlar bilan ham', 'USB PD 3.0 — подходит и другим брендам'], ['100–240 V tarmoq', 'Сеть 100–240 В']),
  'samsung-25w-adapter-uk': i(
    "Xuddi shu Samsung 25 W original adapteri, faqat Britaniya turidagi (uch tishli) vilka bilan. Buyuk Britaniya, BAA yoki Singapurga boradiganlar uchun qulay. O'zbekistonda perexodnik kerak bo'ladi.",
    'Тот же оригинальный адаптер Samsung 25 Вт, но с британской вилкой (три контакта). Удобен для поездок в Великобританию, ОАЭ или Сингапур. В Узбекистане понадобится переходник.',
    ['Britaniya (UK) vilkasi — 3 tishli', 'Британская вилка (UK) — 3 контакта'], SFC, ['USB-C port', 'Порт USB-C'], ['USB PD 3.0 — boshqa brendlar bilan ham', 'USB PD 3.0 — подходит и другим брендам']),
  'belkin-boostcharge-20w': i(
    "Juda kichkina va arzon tezkor adapter: iPhone, AirPods va boshqa USB-C qurilmalar uchun. Cho'ntakka sig'adi, ish yoki safar uchun zaxira adapter sifatida qulay.",
    'Совсем маленький и недорогой быстрый адаптер для iPhone, AirPods и других устройств с USB-C. Помещается в карман — удобен как запасной на работу или в поездку.',
    ['20 W tezkor zaryad', 'Быстрая зарядка 20 Вт'], PD, ['1 ta USB-C port', '1 порт USB-C'], ['Kichik korpus', 'Миниатюрный корпус']),
  'belkin-boostcharge-42w-dual': i(
    "Bitta rozetkadan ikkita qurilma: USB-C porti 30 W, eski kabellar uchun USB-A porti 12 W beradi. Belkin ma'lumotiga ko'ra iPhone'ni 21 daqiqada 50% gacha zaryadlaydi.",
    'Два устройства от одной розетки: порт USB-C даёт 30 Вт, а USB-A для старых кабелей — 12 Вт. По данным Belkin, iPhone заряжается до 50% за 21 минуту.',
    ['USB-C 30 W + USB-A 12 W', 'USB-C 30 Вт + USB-A 12 Вт'], ['PPS — telefonga moslashadi', 'PPS — подстраивается под телефон'], ['iPhone: 21 daqiqada 50%', 'iPhone: 50% за 21 минуту'], ['Ikki qurilmani birga zaryadlaydi', 'Заряжает два устройства сразу']),
  'belkin-boostcharge-67w-3port': i(
    "Noutbuk, telefon va quloqchin uchun bitta adapter. Bitta port ishlatilsa 67 W beradi — MacBook Air va ko'p noutbuklarga yetadi. Uchala port band bo'lsa, quvvat ular orasida bo'linadi.",
    'Один адаптер для ноутбука, телефона и наушников. Через один порт выдаёт 67 Вт — хватает MacBook Air и многим ноутбукам. Если заняты все три порта, мощность делится между ними.',
    ['3 ta USB-C port', '3 порта USB-C'], ['Bitta portdan 67 W', '67 Вт с одного порта'], ['Uchta port birga 65 W', '65 Вт на три порта сразу'], ['PPS va USB PD', 'PPS и USB PD'], ['Noutbuk ham zaryadlaydi', 'Заряжает и ноутбук']),
  'belkin-boostcharge-pro-2in1-qi2': i(
    "Kitobdek yig'iladigan simsiz zaryadlovchi: bir tomonida iPhone, ikkinchisida Apple Watch yoki AirPods. Magnit telefonni o'zi to'g'ri joylaydi. Safarda ikkita kabel o'rniga bittasi yetadi.",
    'Беспроводная зарядка, которая складывается как книжка: с одной стороны iPhone, с другой — Apple Watch или AirPods. Магнит сам ставит телефон правильно. В поездке — один кабель вместо двух.',
    ['iPhone uchun Qi2, 15 W gacha', 'Qi2 до 15 Вт для iPhone'], ['Apple Watch yoki AirPods uchun joy', 'Место для Apple Watch или AirPods'], ["Yig'iladi — safar uchun", 'Складывается — для поездок'], ['Magnitli (MagSafe bilan mos)', 'Магнитное крепление (MagSafe)'], ['StandBy rejimiga mos', 'Поддержка режима StandBy']),
  'belkin-ultracharge-pro-3in1': i(
    "Stol uchun uch qurilmali stansiya: iPhone, Apple Watch va AirPods bir vaqtda zaryadlanadi. Qi2 25 W — iPhone 16 va yangilari simsiz ham juda tez to'ladi. Ichidagi ventilyator telefonni qizib ketishdan saqlaydi.",
    'Настольная станция для трёх устройств: iPhone, Apple Watch и AirPods заряжаются одновременно. Qi2 25 Вт быстро заряжает iPhone 16 и новее без провода. Встроенный вентилятор не даёт телефону перегреваться.',
    ['iPhone 16 va yangilari: 25 W (Qi2)', 'iPhone 16 и новее: 25 Вт (Qi2)'], ['iPhone 12–15: 15 W gacha', 'iPhone 12–15: до 15 Вт'], ['Apple Watch va AirPods uchun joy', 'Места для Apple Watch и AirPods'], ['ChillBoost sovitish ventilyatori', 'Охлаждающий вентилятор ChillBoost'], ["To'plamda 45 W adapter va kabel", 'Адаптер 45 Вт и кабель в комплекте']),
};

export const powerbanks = {
  'belkin-boostcharge-10k': i(
    "Har kuni sumkada yurishi uchun powerbank: telefonni deyarli ikki marta to'ldiradi va uchta qurilmani birga zaryadlaydi. Eski USB-A kabellar ham, USB-C ham mos keladi.",
    'Пауэрбанк на каждый день: почти дважды заряжает телефон и питает три устройства сразу. Подходят и старые кабели USB-A, и USB-C.',
    mah('10 000'), THREE_PORTS, ['Jami 15 W gacha', 'Суммарно до 15 Вт'], LED),
  'belkin-boostcharge-20k': i(
    "Uzoq safar, dacha yoki svet o'chib qolganda kerak bo'ladigan katta powerbank: 10K modelidan ikki baravar sig'imli. Butun oila telefonini zaryadlashga yetadi, uchta port bir vaqtda ishlaydi.",
    'Ёмкий пауэрбанк для дальних поездок, дачи и на случай отключения света: вдвое больше, чем у модели 10K. Хватит на телефоны всей семьи, три порта работают одновременно.',
    mah('20 000'), THREE_PORTS, ['Jami 15 W gacha', 'Суммарно до 15 Вт'], LED),
  'belkin-boostcharge-10k-cable': i(
    "USB-C kabeli o'ziga o'rnatilgan powerbank — kabelni uyda unutib qoldirmaysiz. 20 W bilan telefonni tez to'ldiradi, qo'shimcha USB-C portiga ikkinchi qurilmani ham ulaysiz.",
    'Пауэрбанк со встроенным кабелем USB-C — провод не забудешь дома. Быстро заряжает телефон с мощностью 20 Вт, а к дополнительному порту USB-C можно подключить второе устройство.',
    mah('10 000'), ["O'rnatilgan USB-C kabel", 'Встроенный кабель USB-C'], ['20 W gacha tezkor zaryad', 'Быстрая зарядка до 20 Вт'], ['Bir vaqtda 2 ta qurilma', 'Два устройства одновременно'], ["O'zi zaryadlanayotganda ham ishlaydi", 'Сквозная зарядка (pass-through)']),
  'belkin-boostcharge-magnetic-5k': i(
    "iPhone orqasiga magnit bilan yopishadigan yupqa powerbank: kabelsiz, qo'lda ushlab ishlataverasiz. Ochiladigan tagligi bor — telefonni stolga qo'yib video ko'rish mumkin.",
    'Тонкий пауэрбанк, который крепится к iPhone на магните: без кабеля, телефоном можно пользоваться дальше. Есть откидная подставка — удобно смотреть видео на столе.',
    mah('5 000'), ['iPhone 12 va yangilari uchun magnitli', 'Магнитное крепление для iPhone 12 и новее'], ['Simsiz 7.5 W, USB-C orqali 10 W', 'Без провода 7,5 Вт, по USB-C — 10 Вт'], ['Ochiladigan taglik', 'Откидная подставка'], ['USB-C kabel to\'plamda', 'Кабель USB-C в комплекте']),
  'belkin-boostcharge-pro-magnetic-10k': i(
    "Magnetic 5K'dan ikki baravar sig'imli va ikki baravar tez: yangi Qi2 standarti simsiz 15 W beradi. Kabel bilan 20 W gacha zaryadlaydi. iPhone 12–17 va magnitli Pixel 10 uchun.",
    'Вдвое ёмче и вдвое быстрее, чем Magnetic 5K: новый стандарт Qi2 даёт 15 Вт без провода, а по кабелю — до 20 Вт. Для iPhone 12–17 и магнитных Pixel 10.',
    mah('10 000'), ['Qi2 simsiz zaryad, 15 W', 'Беспроводная зарядка Qi2, 15 Вт'], ['USB-C orqali 20 W gacha', 'По USB-C до 20 Вт'], ["O'rnatilgan taglik", 'Встроенная подставка'], ['Magnitli (MagSafe bilan mos)', 'Магнитное крепление (MagSafe)']),
  'belkin-boostcharge-power-bundle': i(
    "Hammasi bitta qutida: 10 000 mAh powerbank, USB-C devor adapteri va kabellar. Yangi telefon olganlarga yoki sovg'aga qulay — boshqa hech narsa qidirish shart emas.",
    'Всё в одной коробке: пауэрбанк на 10 000 мА·ч, сетевой адаптер USB-C и кабели. Удобно к новому телефону или в подарок — больше ничего искать не нужно.',
    ["10 000 mAh powerbank", 'Пауэрбанк 10 000 мА·ч'], ['USB-C devor adapteri', 'Сетевой адаптер USB-C'], ["Kabellar to'plamda", 'Кабели в комплекте'], ['Powerbank 3 ta qurilmani birga zaryadlaydi', 'Пауэрбанк заряжает 3 устройства сразу']),
  'xiaomi-magnetic-power-bank-5000': i(
    "Atigi 6 mm qalinlikdagi magnitli powerbank — telefon orqasida deyarli sezilmaydi. Vazni 98 g. Mos telefonlarni simsiz 15 W, kabel orqali 22.5 W gacha zaryadlaydi.",
    'Магнитный пауэрбанк толщиной всего 6 мм — почти незаметен на телефоне. Вес 98 г. Совместимые смартфоны заряжает до 15 Вт без провода и до 22,5 Вт по кабелю.',
    mah('5 000'), ['6 mm qalinlik, 98 g', 'Толщина 6 мм, вес 98 г'], ['Simsiz 15 W gacha (iPhone — 7.5 W)', 'Без провода до 15 Вт (iPhone — 7,5 Вт)'], ['USB-C orqali 22.5 W gacha', 'По USB-C до 22,5 Вт'], ['iPhone 12 va yangilariga magnit bilan yopishadi', 'Магнитное крепление для iPhone 12 и новее']),
};

export const cables = {
  'beats-usb-c-cable': i(
    "To'qima qoplamali mustahkam kabel: chigallashmaydi va bukilganda tez sinmaydi. 1.5 m uzunlik rozetkadan divangacha bemalol yetadi. iPhone 15 va yangilari, iPad, Mac hamda Android uchun.",
    'Прочный кабель в тканевой оплётке: не путается и устойчив к перегибам. Длины 1,5 м хватает от розетки до дивана. Для iPhone 15 и новее, iPad, Mac и Android.',
    ['Uzunligi 1.5 m', 'Длина 1,5 м'], ['60 W gacha tezkor zaryad', 'Быстрая зарядка до 60 Вт'], ["To'qima qoplama", 'Тканевая оплётка'], ["USB-C — USB-C, ma'lumot uzatadi", 'USB-C — USB-C, передача данных']),
};

const TX2 = ["To'plam: 2 ta mikrofon + 1 ta qabul qilgich", 'Комплект: 2 микрофона + 1 приёмник'];
const RANGE400 = ['400 metrgacha masofa', 'Дальность до 400 м'];
const DJI_NC = ['2 darajali shovqinni kamaytirish', '2 уровня шумоподавления'];

export const mics = {
  'dji-mic-3': i(
    "DJI'ning eng kuchli simsiz mikrofoni: 16 g, lekin ovozni o'z xotirasiga 32-bit float formatida ham yozadi — baqirganda ham ovoz buzilmaydi. Professional video, intervyu va podkastlar uchun.",
    'Самый мощный беспроводной микрофон DJI: весит 16 г, но пишет звук и во внутреннюю память в 32-bit float — запись не испортится даже при крике. Для профессиональных видео, интервью и подкастов.',
    ['32-bit float ichki yozuv', 'Внутренняя запись 32-bit float'], ['Mikrofon 8 soat, quti bilan 28 soat', 'Микрофон 8 ч, с кейсом — 28 ч'], DJI_NC, ['3 xil ovoz tembri', '3 тембра голоса'], ['4 ta mikrofongacha kengayadi', 'Можно подключить до 4 микрофонов'], RANGE400),
  'dji-mic-2': i(
    "Blogerlar orasida sinalgan mikrofon: aqlli shovqin kamaytirish ko'chada ham ovozni toza qiladi. O'z xotirasiga yozib boradi — kamerada ovoz yozilmay qolsa ham, zaxira nusxa qoladi.",
    'Проверенный блогерами микрофон: умное шумоподавление делает голос чистым даже на улице. Пишет и в собственную память — если на камере звук пропал, останется копия.',
    ['32-bit float ichki yozuv', 'Внутренняя запись 32-bit float'], ['Aqlli shovqin kamaytirish', 'Умное шумоподавление'], ['Mikrofon 6 soat, quti bilan 18 soat', 'Микрофон 6 ч, с кейсом — 18 ч'], ['250 metrgacha masofa', 'Дальность до 250 м'], weight(28)),
  'dji-mic-mini-2tx-case': i(
    "Ikki kishilik suhbat uchun to'liq to'plam: 2 ta mikrofon, qabul qilgich va zaryadlash qutisi. Quti hammasini tartibda saqlaydi va yo'lda qayta zaryadlaydi — kun bo'yi suratga olish uchun.",
    'Полный комплект для диалога: 2 микрофона, приёмник и зарядный кейс. Кейс хранит всё вместе и подзаряжает в дороге — хватит на целый съёмочный день.',
    ["To'plam: 2 mikrofon + qabul qilgich + zaryad qutisi", 'Комплект: 2 микрофона + приёмник + зарядный кейс'], ['Quti bilan jami 48 soatgacha', 'До 48 ч с кейсом'], ['Mikrofon atigi 10 g', 'Микрофон всего 10 г'], DJI_NC, RANGE400),
  'dji-mic-mini-2tx': i(
    "Intervyu va juft bo'lib video oluvchilar uchun: ikkita kichkina mikrofon ikkala odamning ovozini alohida yozadi. Zaryadlash qutisisiz — shuning uchun arzonroq.",
    'Для интервью и съёмок вдвоём: два крошечных микрофона записывают голос каждого. Без зарядного кейса, поэтому дешевле.',
    TX2, ['Mikrofon 11.5 soatgacha ishlaydi', 'Микрофон работает до 11,5 ч'], ['Mikrofon atigi 10 g', 'Микрофон всего 10 г'], DJI_NC, RANGE400),
  'dji-mic-mini-1tx': i(
    "Yakka bloger uchun eng qulay boshlanish: yoqaga 10 g li mikrofonni qistirasiz va ovozingiz toza yoziladi. Reels, TikTok, dars va sharh videolari uchun.",
    'Лучший старт для блогера-одиночки: закрепите на воротнике микрофон весом 10 г — и голос звучит чисто. Для Reels, TikTok, уроков и обзоров.',
    ["To'plam: 1 ta mikrofon + 1 ta qabul qilgich", 'Комплект: 1 микрофон + 1 приёмник'], ['Mikrofon 11.5 soatgacha ishlaydi', 'Микрофон работает до 11,5 ч'], ['Mikrofon atigi 10 g', 'Микрофон всего 10 г'], DJI_NC, RANGE400),
  'hollyland-lark-m3': i(
    "Jamoa bilan suratga olish uchun moslashuvchan tizim: 4 tagacha mikrofon va 4 tagacha qabul qilgichni birga ishlatish mumkin. Har bir ovoz alohida yo'lakka yoziladi, montajda sozlash oson.",
    'Гибкая система для командных съёмок: до 4 микрофонов и до 4 приёмников одновременно. Каждый голос пишется на отдельную дорожку — удобно при монтаже.',
    ['4 ta mikrofon va 4 ta qabul qilgichgacha', 'До 4 микрофонов и 4 приёмников'], ['48 kHz / 32-bit float ovoz', 'Звук 48 кГц / 32-bit float'], ['AI shovqinni kamaytirish', 'Шумоподавление с ИИ'], ["4 ta alohida ovoz yo'lagi", '4 независимые дорожки'], ['300 metrgacha masofa', 'Дальность до 300 м']),
};

const AXIS3 = ["3 o'qli stabilizatsiya — silliq video", '3-осевая стабилизация — плавное видео'];
const DJI_BAT = ['10 soatgacha, telefonni ham zaryadlaydi', 'До 10 ч, может заряжать телефон'];
const FINDMY = ["Apple'ning Find My (Lokator) tarmog'i", 'Сеть «Локатор» (Find My) от Apple'];
const PRECISION = ["Aniq topish: yo'nalish va masofa", 'Точный поиск: направление и расстояние'];
const BAT2032 = ["Batareyasi almashtiriladi (CR2032)", 'Сменная батарейка CR2032'];
const IPHONE_ONLY = ['Faqat iPhone/iPad uchun', 'Только для iPhone и iPad'];
const GALAXY_ONLY = ['Faqat Samsung Galaxy telefonlari uchun', 'Только для смартфонов Samsung Galaxy'];
const TAG500 = ['Batareya 500 kungacha (CR2032)', 'До 500 дней от батарейки CR2032'];
const TRANSCRIBE = ['112 tilda nutqni matnga aylantirish', 'Расшифровка речи на 112 языках'];
const AI_SUM = ['AI xulosa va qisqacha bayon', 'ИИ-резюме и краткое содержание'];
const FREE300 = ['Har oy 300 daqiqa bepul matnga aylantirish', '300 минут расшифровки в месяц бесплатно'];

export const gadgets = {
  'dji-osmo-mobile-8p': i(
    "Yolg'iz suratga oluvchilar uchun stabilizator: ekranli pulti ajralib chiqadi — uzoqdan kadrni ko'rib, boshqarasiz. Kuzatuv moduli istalgan obyektni, masalan mashina yoki velosipedni kadrda ushlab turadi.",
    'Стабилизатор для тех, кто снимает в одиночку: пульт с экраном отсоединяется — можно видеть кадр и управлять на расстоянии. Модуль слежения держит в кадре любой объект, например машину или велосипед.',
    ['Ajraladigan ekranli pult (Osmo FrameTap)', 'Съёмный пульт с экраном (Osmo FrameTap)'], ['ActiveTrack 8.0 — istalgan obyektni kuzatish', 'ActiveTrack 8.0 — слежение за любым объектом'], AXIS3, ['10 soatgacha ishlaydi', 'До 10 ч работы'], weight(386)),
  'dji-osmo-mobile-8': i(
    "Telefonda kinodagidek silliq video: qo'l titrashi bilinmaydi, kamera sizning ortingizdan 360° buriladi. Ichida selfi-tayoq va tripod bor. Bloger va sayohatchilar uchun.",
    'Плавное, как в кино, видео на телефон: дрожание рук не заметно, а камера поворачивается за вами на 360°. Внутри — селфи-палка и штатив. Для блогеров и путешественников.',
    AXIS3, ['ActiveTrack — odamni avtomatik kuzatish', 'ActiveTrack — автослежение за человеком'], ['360° uzluksiz burilish', 'Непрерывный поворот на 360°'], ["O'rnatilgan tayoq (215 mm) va tripod", 'Встроенные штанга (215 мм) и штатив'], DJI_BAT, ['Vazni 170–300 g telefonlar uchun', 'Для телефонов весом 170–300 г']),
  'apple-airtag-2-1': i(
    "Kalit, sumka yoki chamadonni yo'qotmaslik uchun. Buyum uzoqda bo'lsa xaritada, yaqinda bo'lsa strelka bilan ko'rsatadi. Yangi avlodda ovozi 50% balandroq va aniq topish masofasi 1.5 baravargacha uzoq.",
    'Чтобы не терять ключи, сумку или чемодан. Вдали вещь видна на карте, а рядом iPhone покажет направление стрелкой. Во втором поколении звук на 50% громче, а дальность точного поиска — до 1,5 раза больше.',
    FINDMY, PRECISION, ['Ovozi 50% balandroq', 'Звук на 50% громче'], ['5 kishigacha ulashish', 'Можно поделиться с 5 людьми'], water('IP67'), BAT2032, IPHONE_ONLY),
  'apple-airtag-2-4': i(
    "4 ta AirTag bitta qutida: kalit, sumka, chamadon va velosiped uchun yoki butun oilaga. Har biri alohida nomlanadi. Bittadan olgandan ko'ra ancha tejamli.",
    '4 метки AirTag в одной коробке: для ключей, сумки, чемодана и велосипеда или на всю семью. Каждой даётся своё имя. Заметно выгоднее, чем покупать по одной.',
    ["To'plamda 4 ta AirTag", '4 AirTag в комплекте'], FINDMY, PRECISION, ['5 kishigacha ulashish', 'Можно поделиться с 5 людьми'], water('IP67'), BAT2032, IPHONE_ONLY),
  'samsung-galaxy-smarttag2-1': i(
    "Galaxy foydalanuvchilari uchun AirTag o'rnini bosadigan treker. Katta teshigi bor — kalit yoki uy hayvonining bo'yinbog'iga to'g'ridan-to'g'ri osasiz. Topgan odam NFC orqali sizning raqamingizni ko'ra oladi.",
    'Аналог AirTag для владельцев Galaxy. Есть большое отверстие — метка вешается прямо на ключи или ошейник питомца. Нашедший сможет увидеть ваш номер через NFC.',
    ["Compass View — yo'nalishni ko'rsatadi (UWB)", 'Compass View — показывает направление (UWB)'], TAG500, ['Bluetooth masofasi 120 m gacha', 'Радиус Bluetooth до 120 м'], ["NFC'li «Yo'qolgan» rejimi", 'Режим пропажи с NFC'], GALAXY_ONLY),
  'samsung-galaxy-smarttag2-4': i(
    "4 ta SmartTag2 to'plami: mashina kaliti, ryukzak, chamadon va uy hayvoni uchun birdaniga. Barchasini SmartThings ilovasida bitta xaritada ko'rasiz. Dona narxi arzonroq tushadi.",
    'Набор из 4 меток SmartTag2: сразу для ключей от машины, рюкзака, чемодана и питомца. Все видны на одной карте в приложении SmartThings. Цена за штуку ниже.',
    ["To'plamda 4 ta SmartTag2", '4 SmartTag2 в комплекте'], ["Compass View — yo'nalishni ko'rsatadi (UWB)", 'Compass View — показывает направление (UWB)'], TAG500, ["NFC'li «Yo'qolgan» rejimi", 'Режим пропажи с NFC'], GALAXY_ONLY),
  'apple-magic-mouse': i(
    "Mac va iPad uchun original Apple sichqonchasi: butun yuzasi sensorli — barmoqni surib sahifalarni varaqlaysiz. Bir zaryadda bir oy yoki undan ko'p ishlaydi, USB-C orqali zaryadlanadi.",
    'Оригинальная мышь Apple для Mac и iPad: вся поверхность сенсорная — страницы листаются движением пальца. Работает месяц и дольше на одном заряде, заряжается по USB-C.',
    ['Multi-Touch sensorli yuza', 'Сенсорная поверхность Multi-Touch'], ['Batareya 1 oy va undan ortiq', 'Месяц и более без зарядки'], ["USB-C zaryad, kabel to'plamda", 'Зарядка по USB-C, кабель в комплекте'], ['macOS 15.1 / iPadOS 18.1 va yangilari', 'macOS 15.1 / iPadOS 18.1 и новее'], weight(99)),
  'plaud-note': i(
    "Bank kartasidek yupqa (2.99 mm) AI diktofon: telefon orqasiga yopishadi, uchrashuv va telefon suhbatlarini yozadi. Keyin ilova yozuvni matnga aylantirib, asosiy fikrlarni ajratib beradi.",
    'ИИ-диктофон толщиной с банковскую карту (2,99 мм): крепится к телефону и записывает встречи и телефонные разговоры. Затем приложение превращает запись в текст и выделяет главное.',
    ["Uchrashuv va qo'ng'iroqlarni yozadi", 'Запись встреч и звонков'], TRANSCRIBE, AI_SUM, play(30), ['64 GB xotira', '64 ГБ памяти'], ['2.99 mm, 30 g', '2,99 мм, 30 г']),
  'plaud-note-pro': i(
    "Katta yig'ilishlar uchun Plaud: 4 ta mikrofon 5 metrgacha masofadagi ovozni ham aniq yozadi. Kichik AMOLED ekranida yozuv holati va zaryad ko'rinadi. Oddiy Note'dan ancha uzoq ishlaydi.",
    'Plaud для больших совещаний: 4 микрофона чётко записывают голос на расстоянии до 5 метров. На маленьком AMOLED-экране видны статус записи и заряд. Работает заметно дольше обычного Note.',
    ['4 ta mikrofon, 5 metrgacha', '4 микрофона, до 5 метров'], ['0.95″ AMOLED ekran', 'AMOLED-экран 0,95″'], ['50 soatgacha yozadi (5 m rejimida 30 soat)', 'До 50 ч записи (в режиме 5 м — 30 ч)'], TRANSCRIBE, AI_SUM, FREE300),
  'plaud-notepin-s': i(
    "Kiyimga taqib yuriladigan AI diktofon: yoqaga, bo'yinga yoki bilakka taqasiz va bitta tugma bilan yozasiz. Jurnalist, shifokor va ko'p uchrashadiganlar uchun. Telefon qo'ng'iroqlarini yozmaydi.",
    'Носимый ИИ-диктофон: крепится на воротник, шею или запястье, запись включается одной кнопкой. Для журналистов, врачей и тех, у кого много встреч. Телефонные звонки не записывает.',
    ['Magnit, klipsa, tasma va bilaguzuk bilan', 'Магнит, клипса, шнурок и браслет'], ['Yozish tugmasi', 'Кнопка записи'], ['20 soatgacha yozadi', 'До 20 ч записи'], ['64 GB xotira', '64 ГБ памяти'], AI_SUM, weight(17.4)),
};
