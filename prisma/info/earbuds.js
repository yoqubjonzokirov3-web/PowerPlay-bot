import { info as i, ANC, ANC_ADAPTIVE, ancDb, tws, twsAnc, twsTotal, play, fast, driver, bt, MULTI, LDAC, sweat, water, WIRELESS_CASE, TOUCH, weight } from './helpers.js';

const ASSIST = ['Siri va Google Assistant', 'Siri и Google Assistant'];
const FAST_PAIR = ['Google Fast Pair — Android bilan tez ulanish', 'Google Fast Pair — быстрое подключение к Android'];

export default {
  'philips-tat1109': i(
    "Har kungi musiqa va qo'ng'iroqlar uchun ixcham va arzon quloqchin. Bir zaryadda 6 soat ishlaydi, quti esa yana 18 soat qo'shadi. Ter va yomg'ir tomchilaridan qo'rqmaydi.",
    'Компактные и недорогие наушники для музыки и звонков на каждый день. Работают 6 часов, а кейс добавляет ещё 18. Не боятся пота и капель дождя.',
    tws(6, 24), fast(15, 1), driver(10), TOUCH, sweat('IPX4'), bt('5.4')),
  'philips-tat1139': i(
    "Bass yoqtiradiganlar uchun kichkina quloqchin: 13 mm katta dinamiklar kuchli past tovush beradi. Chap quloqchinga bir marta tegsangiz, qo'shimcha bass yoqiladi — ovoz past bo'lganda ham musiqa to'liq eshitiladi.",
    'Маленькие наушники для любителей баса: крупные динамики 13 мм дают мощные низкие частоты. Одно касание левого наушника включает усиление баса — музыка звучит насыщенно даже на малой громкости.',
    driver(13), ["Bir tegishda bassni kuchaytirish", 'Усиление баса одним касанием'], ["Qo'ng'iroqda fon shovqinini kamaytiradi", 'Снижение фонового шума при звонках'], sweat('IPX4'), ASSIST, bt('5.4')),
  'philips-tat2139': i(
    "Katta 13 mm dinamikli va uzoq ishlaydigan quloqchin. Quti bilan 28 soat musiqa beradi — bir necha kun zaryadsiz yurish mumkin. Sport zalida va yo'lda ishlatishga qulay.",
    'Наушники с крупными динамиками 13 мм и запасом заряда: с кейсом до 28 часов музыки, то есть несколько дней без розетки. Удобны в спортзале и в дороге.',
    tws(7, 28), fast(15, 1), driver(13), TOUCH, sweat('IPX4'), bt('5.3')),
  'philips-tat3509': i(
    "Shovqinni bostiradigan qulay narxdagi quloqchin: ANC metro, ofis yoki ko'chadagi shovqinga qarab o'zi moslashadi. Bir vaqtda telefon va noutbukka ulanib turadi.",
    'Доступные наушники с шумоподавлением: ANC сам подстраивается под шум метро, офиса или улицы. Одновременно держат связь с телефоном и ноутбуком.',
    ANC_ADAPTIVE, tws(8, 24), twsAnc(6, 18), fast(15, 1), MULTI, sweat('IPX4')),
  'philips-tat3559': i(
    "ANC'li ixcham quloqchin. 2 ta AI mikrofon ovozingizni shovqindan ajratib beradi, shuning uchun ko'chadan qo'ng'iroq qilish oson. Ovozni Philips Headphones ilovasida o'zingizga moslaysiz.",
    'Компактные наушники с ANC. Два микрофона с ИИ отделяют голос от шума, поэтому удобно звонить с улицы. Звук настраивается в приложении Philips Headphones.',
    ANC, twsTotal(20), ["Qo'ng'iroqlar uchun 2 ta AI mikrofon", '2 микрофона с ИИ для звонков'], FAST_PAIR, ['Philips Headphones ilovasi', 'Приложение Philips Headphones'], sweat('IPX4')),
  'philips-tat5000': i(
    "Uzoq ishlaydigan Philips quloqchini: quti bilan 40 soatgacha. Gibrid ANC shovqinga o'zi moslashadi, «atrofni eshitish» rejimi esa quloqchinni yechmasdan gaplashishga imkon beradi.",
    'Долгоиграющие наушники Philips: до 40 часов с кейсом. Гибридный ANC сам подстраивается под шум, а режим прозрачности позволяет разговаривать, не снимая наушники.',
    ANC_ADAPTIVE, ['Atrofni eshitish rejimi', 'Режим прозрачности'], tws(10, 40), fast(15, 3), ASSIST, bt('5.4')),
  'sony-wf-1000xm5': i(
    "Sony'ning premium quloqchini: kuchli shovqin bostirish va LDAC orqali batafsil, toza ovoz. Har bir quloqchin bor-yo'g'i 5.9 g — uzoq vaqt taqsangiz ham charchatmaydi.",
    'Премиальные наушники Sony: сильное шумоподавление и детальный, чистый звук с LDAC. Каждый наушник весит всего 5,9 г — в них комфортно весь день.',
    ANC, tws(12, 24), ['ANC yoqilganda 8 soatgacha', 'С ANC — до 8 ч'], LDAC, MULTI, WIRELESS_CASE, sweat('IPX4')),
  'sony-wf-1000xm6': i(
    "Sony'ning yangi flagman quloqchini. QN3e protsessori XM5'nikidan 3 baravar tez ishlaydi va shovqinni yanada chuqurroq kesadi. 8 ta mikrofon va suyak datchigi shovqinli joyda ham ovozingizni aniq yetkazadi.",
    'Новый флагман Sony. Процессор QN3e втрое быстрее, чем в XM5, и глубже отсекает шум. 8 микрофонов и датчик костной проводимости чётко передают голос даже в шумном месте.',
    ANC, ['QN3e protsessori va 8 ta mikrofon', 'Процессор QN3e и 8 микрофонов'], tws(12, 24), ['ANC yoqilganda 8 soatgacha', 'С ANC — до 8 ч'], ["Qo'ng'iroqda AI ovozni tozalaydi", 'ИИ очищает голос при звонках'], LDAC),
  'soundcore-liberty-4': i(
    "Musiqa va sport uchun ko'p funksiyali quloqchin: shovqinni bostiradi, kino va musiqaga hajmli ovoz beradi. Ichidagi datchik mashg'ulot paytida yurak urishini ham o'lchaydi.",
    'Многофункциональные наушники для музыки и спорта: шумоподавление и объёмный звук для фильмов и музыки. Встроенный датчик измеряет пульс во время тренировки.',
    ANC, ["Yurak urishini o'lchash", 'Измерение пульса'], ['Hajmli (3D) ovoz', 'Объёмный 3D-звук'], LDAC, tws(9, 28), twsAnc(7, 24)),
  'huawei-freebuds-6i': i(
    "Huawei'ning qulay narxdagi ANC'li quloqchini. 11 mm dinamikdagi to'rtta magnit bassni chuqur va aniq qiladi. Har biri 5.4 g, IP54 himoyasi bilan sportga ham mos.",
    'Доступные наушники Huawei с ANC. Динамик 11 мм с четырьмя магнитами даёт глубокий и чёткий бас. Каждый весит 5,4 г, а защита IP54 позволяет брать их на тренировку.',
    ANC, driver(11), tws(8, 35), twsAnc(5, 20), MULTI, water('IP54'), bt('5.3')),
  'huawei-freebuds-pro-4': i(
    "Har bir quloqchinda ikkita dinamik: 11 mm'li bass uchun, yupqa planar esa yuqori tovushlar uchun. Shu sababli musiqadagi mayda tafsilotlar ham eshitiladi. Shovqinni bostirish va toza qo'ng'iroqlar bilan.",
    'В каждом наушнике два излучателя: 11 мм для баса и тонкий планарный для высоких частот, поэтому в музыке слышны даже мелкие детали. С шумоподавлением и чистой связью при звонках.',
    ANC, ['Ikki dinamikli tizim: 11 mm + planar', 'Два излучателя: 11 мм + планарный'], tws(6.5, 31), twsAnc(5, 23), water('IP54'), bt('5.2')),
  'huawei-freebuds-pro-5': i(
    "Huawei'ning yangi flagman quloqchini: shovqinni bir vaqtda ikkita dinamik bilan bostiradi va 10 Hz dan 48 kHz gacha keng diapazonda ovoz beradi. Quloqchinlar suv va changga IP57 darajasida chidamli.",
    'Новый флагман Huawei: шум подавляют сразу два излучателя, а диапазон звука — от 10 Гц до 48 кГц. Сами наушники защищены от воды и пыли по стандарту IP57.',
    ['Ikki dinamikli shovqin bostirish (ANC)', 'Шумоподавление двумя излучателями (ANC)'], tws(9, 38), twsAnc(6, 25), WIRELESS_CASE, water('IP57'), bt('6.0')),
  'huawei-freeclip-2': i(
    "Quloqqa klipsa kabi taqiladigan ochiq quloqchin: quloq yo'lini yopmaydi, atrofni eshitib turasiz. Atigi 5.1 g, taqinchoqdek ko'rinadi. Ovoz balandligi atrofdagi shovqinga qarab o'zi moslashadi.",
    'Открытые наушники-клипсы: не закрывают слуховой проход, и вы слышите всё вокруг. Весят всего 5,1 г и выглядят как украшение. Громкость сама подстраивается под шум.',
    ["Ochiq tur — quloqni yopmaydi", 'Открытый тип — не закрывает ухо'], tws(9, 38), driver(10.8), ['Ovoz balandligi avtomatik moslashadi', 'Автоматическая подстройка громкости'], MULTI, WIRELESS_CASE, bt('6.0')),
  'oneplus-buds-3': i(
    "Ikki dinamikli (10.4 + 6 mm) quloqchin: bass ham, yuqori tovushlar ham aniq chiqadi. Shovqinni 49 dB gacha kesadi va quti bilan 44 soatgacha ishlaydi — uzoq safarga yaxshi tanlov.",
    'Наушники с двумя динамиками (10,4 + 6 мм): чёткий бас и чистые верха. Подавляют шум до 49 дБ и работают до 44 часов с кейсом — хороший выбор для дальних поездок.',
    ancDb(49), ['Ikki dinamik: 10.4 + 6 mm', 'Два динамика: 10,4 + 6 мм'], tws(10, 44), twsAnc(6.5, 28), water('IP55')),
  'oneplus-buds-4': i(
    "Buds 3'ning kuchaytirilgan avlodi: ikkita DAC har bir dinamikni alohida boshqaradi, ANC esa 55 dB gacha yetadi va vaziyatga moslashadi. 10 daqiqa zaryad 11 soat musiqaga yetadi.",
    'Усиленное продолжение Buds 3: два ЦАП управляют каждым динамиком отдельно, а адаптивный ANC доходит до 55 дБ. 10 минут зарядки хватает на 11 часов музыки.',
    ancDb(55), ['Ikki dinamik (11 + 6 mm) va ikki DAC', 'Два динамика (11 + 6 мм) и два ЦАП'], tws(11, 45), twsAnc(6, 24), fast(10, 11), water('IP55'), bt('5.4')),
  'oneplus-buds-pro-3': i(
    "OnePlus'ning Pro modeli: ovozi Daniyaning mashhur Dynaudio kompaniyasi bilan birga sozlangan. 11 mm va 6 mm dinamiklar ikkita DAC bilan ishlaydi, shovqin 50 dB gacha bostiriladi.",
    'Pro-модель OnePlus: звук настроен вместе с датской компанией Dynaudio. Динамики 11 и 6 мм работают с двумя ЦАП, а шум подавляется до 50 дБ.',
    ['Dynaudio bilan sozlangan ovoz', 'Звук, настроенный вместе с Dynaudio'], ancDb(50), ['Ikki dinamik (11 + 6 mm) va ikki DAC', 'Два динамика (11 + 6 мм) и два ЦАП'], tws(10, 43), water('IP55')),
  'beats-powerbeats-pro-2': i(
    "Jiddiy sport uchun quloqchin: egiluvchan ilgaklar yugurish va mashqda ham quloqda mahkam turadi. Mashg'ulot paytida yurak urishini o'lchaydi. Apple H2 chipi tufayli iPhone bilan darhol ulanadi, Android bilan ham ishlaydi.",
    'Наушники для серьёзного спорта: гибкие заушины надёжно держатся на бегу и в зале. Измеряют пульс во время тренировки. Чип Apple H2 мгновенно подключает их к iPhone, работают и с Android.',
    ['Quloq ilgagi — tushib ketmaydi', 'Заушина — не выпадают'], ["Mashg'ulotda yurak urishini o'lchash", 'Измерение пульса на тренировке'], ['ANC va Transparency rejimi', 'ANC и режим прозрачности'], twsTotal(45), ['Hajmli ovoz (Spatial Audio)', 'Пространственное аудио'], weight(8.7)),
  'shokz-openrun-pro-2': i(
    "Yuguruvchilar uchun quloqchin: ovozni suyak orqali uzatadi va quloqni ochiq qoldiradi — mashina va odamlarni eshitib turasiz. Bass uchun alohida havo dinamigi bor. Standart o'lcham.",
    'Наушники для бега: передают звук через кость и оставляют уши открытыми — вы слышите машины и людей. За бас отвечает отдельный воздушный динамик. Стандартный размер.',
    ["Suyak o'tkazuvchanligi + havo dinamigi", 'Костная проводимость + воздушный динамик'], ["Quloq ochiq — atrof eshitiladi", 'Уши открыты — слышно всё вокруг'], play(12), fast(5, 2.5), water('IP55'), weight(30.3)),
  'shokz-openrun-pro-2-mini': i(
    "OpenRun Pro 2'ning kichik o'lchami: ovozi va batareyasi bir xil, lekin orqa yoyi kaltaroq. Boshi kichikroq bo'lganlarga qulay — yugurganda yoy bo'yinga tegib turmaydi.",
    'Уменьшенная версия OpenRun Pro 2: звук и батарея те же, но дужка короче. Удобна для небольшой головы — на бегу дужка не задевает шею.',
    ["Kalta yoy (Mini o'lcham)", 'Короткая дужка (размер Mini)'], ["Suyak o'tkazuvchanligi + havo dinamigi", 'Костная проводимость + воздушный динамик'], play(12), fast(5, 2.5), water('IP55'), weight(30)),
  'shokz-openfit-2-plus': i(
    "Quloq orqasiga ilinadigan ochiq simsiz quloqchin: quloq yo'lini yopmaydi va kun bo'yi bezovta qilmaydi. Dolby Audio ovozni kengroq qiladi. Yurish, ofis va sport uchun.",
    'Открытые беспроводные наушники с заушиной: не закрывают слуховой проход и не мешают весь день. Dolby Audio делает звук объёмнее. Для прогулок, офиса и спорта.',
    ["Ochiq tur — quloqni yopmaydi", 'Открытый тип — не закрывает ухо'], ['Dolby Audio', 'Dolby Audio'], tws(11, 48), fast(10, 2), WIRELESS_CASE, water('IP55'), MULTI),
  'shokz-openfit-se': i(
    "Ochiq turdagi Shokz quloqchini to'plamda: zaryadlash qutisi va olib yurish uchun qattiq g'ilof bilan. Yumshoq ilgagi quloqda yengil turadi, atrofdagi tovushlar esa eshitilib turadi.",
    'Открытые наушники Shokz в комплекте: зарядный кейс и жёсткий чехол для переноски. Мягкая заушина почти не ощущается, а окружающие звуки остаются слышны.',
    ["Ochiq tur — quloqni yopmaydi", 'Открытый тип — не закрывает ухо'], tws(7, 28), fast(5, 1), ["To'plamda olib yurish g'ilofi", 'Чехол для переноски в комплекте']),
  'cmf-buds-neo': i(
    "Nothing'ning CMF brendidan hamyonbop quloqchin: shovqinni 35 dB gacha bostiradi va quti bilan 52 soatgacha ishlaydi. Kundalik musiqa, dars va yo'l uchun.",
    'Доступные наушники бренда CMF от Nothing: подавляют шум до 35 дБ и работают до 52 часов с кейсом. Для музыки, учёбы и дороги на каждый день.',
    ancDb(35), tws(11, 52), twsAnc(8, 30), driver(12.4), ["Qo'ng'iroqlar uchun 4 ta mikrofon", '4 микрофона для звонков'], water('IP55'), bt('6.0')),
  'cmf-buds-pro-2': i(
    "Qutisidagi buraladigan g'ildirakcha (Smart Dial) bilan ajralib turadi: ovozni sozlash, trekni almashtirish va pauza shu yerdan. Ikki dinamik va LDAC narxiga nisbatan juda yaxshi ovoz beradi.",
    'Главная особенность — поворотное колёсико Smart Dial на кейсе: громкость, треки и пауза. Два динамика и LDAC дают отличный звук для своей цены.',
    ['Qutida Smart Dial boshqaruvi', 'Колёсико Smart Dial на кейсе'], ancDb(50), ['Ikki dinamik: 11 + 6 mm', 'Два динамика: 11 + 6 мм'], LDAC, tws(11, 43), twsAnc(6.5, 26), water('IP55')),
  'cmf-clip-pro': i(
    "Quloqqa qisqich kabi taqiladigan ochiq quloqchin: hech narsani yopmaydi, ko'zoynak va zirak bilan ham qulay. LDAC sifatli ovoz beradi, qutidagi Smart Dial esa musiqani boshqaradi.",
    'Открытые наушники-клипсы: ничего не закрывают, удобны с очками и серьгами. LDAC отвечает за качество звука, а Smart Dial на кейсе управляет музыкой.',
    ["Ochiq klipsa — quloqni yopmaydi", 'Открытая клипса — не закрывает ухо'], LDAC, tws(10, 32.5), fast(10, 4), ['Qutida Smart Dial boshqaruvi', 'Колёсико Smart Dial на кейсе'], water('IP54'), weight(6.5)),
  'samsung-galaxy-buds-core': i(
    "Samsung'ning eng hamyonbop ANC'li quloqchini. Galaxy telefon bilan bir zumda ulanadi va Galaxy AI tarjima funksiyalarini qo'llaydi. 3 ta mikrofon ovozingizni aniq yetkazadi.",
    'Самые доступные наушники Samsung с ANC. Мгновенно подключаются к Galaxy и поддерживают перевод Galaxy AI. 3 микрофона чётко передают голос.',
    ANC, twsTotal(35), ['ANC bilan jami 20 soatgacha', 'С ANC — до 20 ч с кейсом'], ['Galaxy AI (Galaxy telefonlarda)', 'Galaxy AI (на смартфонах Galaxy)'], water('IP54'), bt('5.4')),
  'samsung-galaxy-buds3-fe': i(
    "Buds3 seriyasining hamyonbop modeli: «oyoqchali» dizayn va 11 mm dinamik. Shovqinni bostiradi, oyoqchani siqib musiqani boshqarasiz. Galaxy foydalanuvchilari uchun narx va imkoniyat muvozanati.",
    'Доступная модель серии Buds3: дизайн с «ножкой» и динамик 11 мм. Есть шумоподавление, музыка управляется нажатием на ножку. Баланс цены и возможностей для владельцев Galaxy.',
    ANC, driver(11), tws(8.5, 30), twsAnc(6, 24), ["Qo'ng'iroqlar uchun 3 ta mikrofon", '3 микрофона для звонков'], water('IP54')),
  'samsung-galaxy-buds3-pro': i(
    "Samsung'ning Pro quloqchini: ikki yo'lli dinamik va ikki kuchaytirgich 24 bitli tiniq ovoz beradi. Kuchli ANC va IP57 himoya bilan safar, sport va ish uchun birdek mos.",
    'Pro-наушники Samsung: двухполосный динамик с двумя усилителями даёт чистый 24-битный звук. Сильный ANC и защита IP57 — для поездок, спорта и работы.',
    ANC, ["Ikki yo'lli dinamik, ikki kuchaytirgich", 'Двухполосный динамик, два усилителя'], ['24 bitli Hi-Fi ovoz (Galaxy bilan)', '24-битный Hi-Fi звук (с Galaxy)'], twsTotal(30), ['ANC bilan jami 26 soatgacha', 'С ANC — до 26 ч с кейсом'], water('IP57')),
  'samsung-galaxy-buds4': i(
    "Samsung'ning yangi avlod quloqchini, ochiq turda: rezina uchligi yo'q, quloqqa bosmaydi. Shunga qaramay shovqinni bostirish funksiyasi bor. Vakuumli quloqchin yoqtirmaydiganlar uchun.",
    'Новое поколение Samsung открытого типа: без резиновых насадок, не давят на ухо. При этом есть шумоподавление. Для тех, кто не любит вакуумные наушники.',
    ["Ochiq tur — rezina uchliksiz", 'Открытый тип — без насадок'], ANC, twsTotal(30), water('IP54'), bt('6.1')),
  'samsung-galaxy-buds4-pro': i(
    "Galaxy Buds4 seriyasining eng kuchlisi: ikki yo'lli dinamik va kuchli shovqin bostirish. Rezina uchliklari quloqni zich yopadi, IP57 esa yomg'ir va terdan saqlaydi.",
    'Старшая модель серии Galaxy Buds4: двухполосный динамик и мощное шумоподавление. Насадки плотно прилегают, а IP57 защищает от дождя и пота.',
    ANC, ["Ikki yo'lli dinamik, ikki kuchaytirgich", 'Двухполосный динамик, два усилителя'], tws(7, 30), twsAnc(6, 26), water('IP57'), bt('6.1')),
  'noise-master-buds': i(
    "Noise va Bose hamkorligidagi quloqchin: ovozi Bose muhandislari tomonidan sozlangan. Shovqinni 49 dB gacha bostiradi, 6 ta mikrofon qo'ng'iroqlarni tiniq qiladi.",
    'Наушники Noise, созданные совместно с Bose: звук настроен инженерами Bose. Подавляют шум до 49 дБ, а 6 микрофонов обеспечивают чистую связь.',
    ['Sound by Bose', 'Sound by Bose'], ancDb(49), twsTotal(44), driver(12.4), ["Qo'ng'iroqlar uchun 6 ta mikrofon", '6 микрофонов для звонков'], ['Hajmli ovoz va LHDC 5.0', 'Пространственный звук и LHDC 5.0']),
};
