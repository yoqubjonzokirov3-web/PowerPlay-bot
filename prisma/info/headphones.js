import { info as i, ANC, ANC_ADAPTIVE, ancDb, NO_ANC, play, playAnc, fast, driver, bt, MULTI, LDAC, sweat, water, FOLD, AURACAST, watt, weight, BOTH_OS } from './helpers.js';

const ASSIST = ['Siri va Google Assistant', 'Siri и Google Assistant'];
const ON_EAR = ['Quloq ustiga qo\'yiladigan yengil tur', 'Лёгкий накладной тип'];
const OVER_EAR = ['Quloqni to\'liq qoplaydi', 'Полностью закрывают уши'];
const PURE_BASS = ['JBL Pure Bass ovozi', 'Звук JBL Pure Bass'];
const SMART_AMBIENT = ['Smart Ambient — atrofni eshitish', 'Smart Ambient — слышно окружение'];

export default {
  'philips-tah2209': i(
    "Philips'ning sodda va yengil simsiz quloqchini. Quloq ustida turadi, bir zaryadda 25 soat ishlaydi. Bir vaqtda telefon va noutbukka ulanadi — dars va onlayn uchrashuvlar uchun qulay.",
    'Простые и лёгкие беспроводные наушники Philips. Накладные, работают 25 часов без подзарядки. Одновременно подключаются к телефону и ноутбуку — удобно для учёбы и онлайн-встреч.',
    ON_EAR, play(25), fast(15, 1), driver(32), MULTI, bt('5.4')),
  'philips-tah4209': i(
    "Uzoq ishlaydigan yengil quloqchin: bir zaryadda 55 soatgacha, ya'ni bir haftadan ko'proq kundalik foydalanish. Yig'ilib, sumkaga oson sig'adi.",
    'Лёгкие наушники с большим запасом заряда: до 55 часов — это больше недели ежедневного использования. Складываются и легко помещаются в сумку.',
    ON_EAR, play(55), fast(15, 2), driver(32), FOLD, ASSIST),
  'philips-tah5209': i(
    "Quloqni to'liq yopadigan yumshoq yostiqchali quloqchin. 40 mm katta dinamiklar kuchliroq bass beradi, batareya esa 65 soatgacha yetadi. Uyda kino va musiqa uchun qulay.",
    'Полноразмерные наушники с мягкими амбушюрами. Крупные динамики 40 мм дают более мощный бас, а батареи хватает до 65 часов. Удобны для фильмов и музыки дома.',
    OVER_EAR, play(65), driver(40), ['2 soatda to\'liq zaryadlanadi', 'Полная зарядка за 2 часа'], ASSIST, bt('5.3')),
  'sony-ult-wear': i(
    "Sony'ning bass sevuvchilar uchun modeli: ULT tugmasi past tovushlarni ikki darajada kuchaytiradi — konsertdagi kabi his beradi. Shovqinni ham bostiradi.",
    'Модель Sony для любителей баса: кнопка ULT усиливает низкие частоты в двух режимах — ощущения как на концерте. Есть и шумоподавление.',
    ['ULT tugmasi — 2 darajali kuchli bass', 'Кнопка ULT — 2 уровня мощного баса'], ANC, playAnc(50, 30), driver(40), MULTI, weight(255)),
  'sony-wh-ch520': i(
    "Sony'ning yengil va mashhur kundalik quloqchini — bor-yo'g'i 147 g. Bir zaryadda 50 soatgacha ishlaydi, DSEE siqilgan musiqa sifatini tiklaydi. Talabalar uchun ajoyib tanlov.",
    'Лёгкие и популярные наушники Sony на каждый день — всего 147 г. До 50 часов без подзарядки, а DSEE восстанавливает качество сжатой музыки. Отличный выбор для студентов.',
    ON_EAR, weight(147), play(50), fast(3, 1.5), ['DSEE — ovoz sifatini tiklaydi', 'DSEE — восстановление качества звука'], MULTI, NO_ANC),
  'sony-wh-ch720n': i(
    "Sony'ning shovqinni bostiradigan eng yengil katta quloqchinlaridan: 192 g. Ichida flagman modellardagi V1 protsessori bor. Uzoq parvoz, ofis va o'qish uchun.",
    'Одни из самых лёгких полноразмерных наушников Sony с шумоподавлением — 192 г. Внутри процессор V1, как у флагманов. Для перелётов, офиса и учёбы.',
    ANC, ['Sony V1 protsessori', 'Процессор Sony V1'], playAnc(50, 35), OVER_EAR, weight(192), MULTI),
  'sony-wh-1000xm5': i(
    "Sony'ning mashhur flagmani: 8 ta mikrofon va ikkita protsessor samolyot, metro va ofis shovqinini deyarli o'chiradi. LDAC bilan batafsil ovoz, yumshoq yostiqchalari soatlab charchatmaydi.",
    'Знаменитый флагман Sony: 8 микрофонов и два процессора почти полностью убирают шум самолёта, метро и офиса. Детальный звук с LDAC и мягкие амбушюры на много часов.',
    ['Kuchli ANC: 8 ta mikrofon, QN1 + V1', 'Мощный ANC: 8 микрофонов, QN1 + V1'], playAnc(40, 30), LDAC, ["Qo'ng'iroqlar uchun 4 ta mikrofon", '4 микрофона для звонков'], MULTI, weight(250)),
  'sony-wh-1000xm6': i(
    "Sony'ning eng yangi flagmani: QN3 protsessori oldingi QN1'dan 7 baravar tez, 12 ta mikrofon shovqinni yana ham chuqur kesadi. XM5'dan farqli ravishda yig'iladi. 3 daqiqa zaryad 3 soatga yetadi.",
    'Новейший флагман Sony: процессор QN3 в 7 раз быстрее прежнего QN1, а 12 микрофонов ещё глубже убирают шум. В отличие от XM5, складываются. 3 минуты зарядки хватает на 3 часа.',
    ['Eng kuchli ANC: QN3 va 12 ta mikrofon', 'Самый мощный ANC: QN3 и 12 микрофонов'], playAnc(40, 30), fast(3, 3), FOLD, LDAC, MULTI, weight(254)),
  'jbl-tune-530bt': i(
    "JBL'ning ixcham va yengil quloqchini: yig'iladi, atigi 157 g. Batareyasi 76 soatgacha yetadi, 5 daqiqa zaryad esa yana 5 soat musiqa beradi.",
    'Компактные и лёгкие наушники JBL: складываются и весят всего 157 г. Батареи хватает до 76 часов, а 5 минут зарядки дают ещё 5 часов музыки.',
    ON_EAR, PURE_BASS, play(76), fast(5, 5), FOLD, MULTI, bt('6.0')),
  'jbl-tune-730bt': i(
    "Tune 530BT'ning quloqni to'liq yopadigan akasi: 40 mm dinamik va yumshoq yostiqchalar tashqi shovqinni tabiiy ravishda kamaytiradi. 76 soatlik batareya bilan haftalab zaryadsiz.",
    'Полноразмерный старший брат Tune 530BT: динамики 40 мм и мягкие амбушюры, которые сами приглушают внешний шум. Батареи на 76 часов хватает надолго.',
    OVER_EAR, PURE_BASS, driver(40), play(76), fast(5, 5), FOLD, NO_ANC),
  'jbl-tune-770nc': i(
    "Shovqinni bostiradigan hamyonbop JBL: ANC atrofga moslashadi, Smart Ambient bilan esa kerak bo'lganda tashqarini eshitasiz. ANC o'chiq holda 70 soatgacha ishlaydi.",
    'Доступные JBL с шумоподавлением: ANC подстраивается под обстановку, а Smart Ambient при необходимости пропускает внешние звуки. Без ANC работают до 70 часов.',
    ANC_ADAPTIVE, SMART_AMBIENT, PURE_BASS, playAnc(70, 44), fast(5, 3), MULTI, bt('5.3')),
  'jbl-tune-780nc': i(
    "Tune 770NC'ning yangi avlodi: batareya uzoqroq (76 soatgacha), tez zaryad kuchliroq va Bluetooth 6.0 bor. 5 ta mikrofon shovqin bostirish va qo'ng'iroqlarni yaxshilaydi.",
    'Новое поколение Tune 770NC: дольше работает (до 76 часов), быстрее заряжается и поддерживает Bluetooth 6.0. 5 микрофонов улучшают шумоподавление и звонки.',
    ANC_ADAPTIVE, playAnc(76, 50), fast(5, 5), ['5 ta mikrofon', '5 микрофонов'], PURE_BASS, MULTI, bt('6.0')),
  'jbl-live-770nc': i(
    "JBL'ning yuqoriroq Live seriyasi: True Adaptive ANC shovqinni real vaqtda o'lchab, unga moslashadi. JBL Spatial Sound kino va musiqaga hajm qo'shadi. Ofis va safar uchun.",
    'Более высокая серия JBL Live: True Adaptive ANC измеряет шум в реальном времени и подстраивается. JBL Spatial Sound добавляет объём фильмам и музыке. Для офиса и поездок.',
    ['True Adaptive ANC', 'True Adaptive ANC'], ['JBL Spatial Sound — hajmli ovoz', 'JBL Spatial Sound — объёмный звук'], SMART_AMBIENT, playAnc(65, 50), driver(40), bt('5.3')),
  'jbl-live-780nc': i(
    "Live seriyasining yangi modeli: ikkinchi avlod True Adaptive ANC 2.0 va 6 ta mikrofon. Bir zaryadda 80 soatgacha ishlaydi — JBL quloqchinlari ichida eng uzoqlaridan.",
    'Новая модель серии Live: второе поколение True Adaptive ANC 2.0 и 6 микрофонов. До 80 часов на одном заряде — один из лучших показателей у JBL.',
    ['True Adaptive ANC 2.0', 'True Adaptive ANC 2.0'], ['6 ta mikrofon', '6 микрофонов'], playAnc(80, 50), fast(5, 4), driver(40), weight(260)),
  'jbl-project-rock-over-ear': i(
    "JBL, Under Armour va Duayn Jonson (The Rock) birga yaratgan zal uchun quloqchin. Terga chidamli, og'ir mashqda ham boshda mahkam turadi. TalkThru tugmasi murabbiyni yechmasdan eshitishga yordam beradi.",
    'Наушники для зала, созданные JBL, Under Armour и Дуэйном Джонсоном (The Rock). Не боятся пота и крепко держатся даже на тяжёлой тренировке. Кнопка TalkThru позволяет слышать тренера, не снимая их.',
    ANC_ADAPTIVE, ['TalkThru — yechmasdan gaplashish', 'TalkThru — разговор, не снимая наушники'], sweat('IPX4'), play(45), fast(5, 2), driver(40), weight(294)),
  'beats-studio-pro': i(
    "Beats'ning premium modeli: USB-C kabel orqali sifat yo'qotmasdan (lossless) musiqa eshitasiz, hajmli ovoz esa bosh harakatini kuzatadi. ANC va Transparency bir tugmada almashadi.",
    'Премиальная модель Beats: по кабелю USB-C музыка звучит без потерь (lossless), а пространственное аудио следит за движением головы. ANC и прозрачность переключаются одной кнопкой.',
    ['ANC va Transparency rejimi', 'ANC и режим прозрачности'], play(40), ['USB-C orqali lossless ovoz', 'Звук без потерь по USB-C'], ['Hajmli ovoz (Spatial Audio)', 'Пространственное аудио'], driver(40), BOTH_OS, weight(260)),
  'marshall-major-v': i(
    "Rok uslubidagi klassik Marshall dizayni va o'ziga xos jonli ovoz. Bir zaryadda 100 soatdan ortiq ishlaydi va simsiz ham zaryadlanadi. Sozlanadigan M-tugma Spotify yoki yordamchini ochadi.",
    'Классический рок-дизайн и фирменный живой звук Marshall. Более 100 часов на одном заряде и беспроводная зарядка. Настраиваемая M-кнопка запускает Spotify или голосового помощника.',
    ['100+ soat ishlaydi', 'Более 100 ч работы'], ['Simsiz zaryadlanadi', 'Беспроводная зарядка'], fast(15, 15), ON_EAR, FOLD, ['3.5 mm kabel bilan ham ishlaydi', 'Работают и по кабелю 3,5 мм'], weight(186)),
  'cmf-headphone-pro': i(
    "O'zgacha dizaynli CMF quloqchini: yon tomondagi slayder bilan bassni bir harakatda oshirasiz, yostiqchalarini boshqa rangga almashtirish mumkin. Batareyasi 100 soatgacha yetadi.",
    'Наушники CMF с необычным дизайном: слайдер сбоку одним движением усиливает бас, а амбушюры можно заменить на другой цвет. Батареи хватает до 100 часов.',
    ancDb(40), playAnc(100, 50), LDAC, ['Energy Slider — bassni qo\'lda sozlash', 'Energy Slider — ручная настройка баса'], ['Almashtiriladigan yostiqchalar', 'Сменные амбушюры']),
  'redmi-headphones-neo': i(
    "Xiaomi'ning hamyonbop katta quloqchini: 72 soatgacha ishlaydi va USB kabel orqali ham yuqori sifatli ovoz (20 Hz – 40 kHz) beradi. Kino, o'yin va o'qish uchun.",
    'Доступные полноразмерные наушники Xiaomi: до 72 часов работы и качественный звук (20 Гц – 40 кГц) также по USB-кабелю. Для фильмов, игр и учёбы.',
    OVER_EAR, play(72), ['USB kabel orqali ham ishlaydi', 'Работают и по USB-кабелю'], ['600 mAh batareya', 'Батарея 600 мА·ч'], weight(263), bt('5.4')),
};

export const speakers = {
  'jbl-go-5': i(
    "Cho'ntakka sig'adigan eng kichik JBL kolonkasi. Suv va changdan to'liq himoyalangan — dush, hovuz va sayohatga bemalol olib borasiz. Playtime Boost yoqilsa, yana 2 soat qo'shiladi.",
    'Самая маленькая колонка JBL, которая помещается в карман. Полностью защищена от воды и пыли — можно брать в душ, к бассейну и в поездку. Режим Playtime Boost добавляет ещё 2 часа.',
    watt(4.8), ['8 soat + 2 soat Playtime Boost', '8 ч + 2 ч в режиме Playtime Boost'], water('IP68'), bt('6.0')),
  'jbl-clip-5': i(
    "Ilgakli (karabin) kolonka: ryukzak, velosiped yoki chodirga ilib qo'yasiz. Kichkina bo'lsa ham 7 W kuchli ovoz beradi. Yurish va velosiped sayri uchun ideal.",
    'Колонка с карабином: цепляется на рюкзак, велосипед или палатку. Несмотря на размер, выдаёт мощные 7 Вт. Идеальна для походов и велопрогулок.',
    ["O'rnatilgan karabin ilgak", 'Встроенный карабин'], watt(7), ['12 soat + 3 soat Playtime Boost', '12 ч + 3 ч в режиме Playtime Boost'], water('IP67'), AURACAST, bt('5.3')),
  'jbl-grip': i(
    "Qo'lda ushlashga qulay banka shaklidagi kolonka, orqasida rangli yoritgichi bor. 1 metrdan tushib ketsa ham ishlayveradi. Go va Clip'dan kuchliroq, Flip'dan ixchamroq.",
    'Колонка в форме банки, которую удобно держать в руке, с цветной подсветкой сзади. Выдерживает падение с 1 метра. Мощнее Go и Clip, компактнее Flip.',
    watt(16), ['Rangli yoritgich', 'Цветная подсветка'], ['12 soat + 2 soat Playtime Boost', '12 ч + 2 ч в режиме Playtime Boost'], water('IP68'), ['1 m balandlikdan tushishga chidamli', 'Выдерживает падение с 1 м']),
  'jbl-flip-7': i(
    "JBL'ning mashhur kolonkasi: 35 W quvvat kichik bazm yoki piknikka bemalol yetadi. AI Sound Boost baland ovozda ham musiqani buzilmasdan chiqaradi.",
    'Популярная колонка JBL: 35 Вт с запасом хватает для небольшой вечеринки или пикника. AI Sound Boost сохраняет чистый звук даже на высокой громкости.',
    watt(35), ['AI Sound Boost — toza va baland ovoz', 'AI Sound Boost — чистый громкий звук'], ['14 soat + 2 soat Playtime Boost', '14 ч + 2 ч в режиме Playtime Boost'], water('IP68'), AURACAST, bt('5.4')),
  'jbl-charge-6': i(
    "Katta davra uchun kuchli kolonka, ayni paytda powerbank: telefoningizni ham zaryadlaydi. Bir zaryadda kun bo'yi — 28 soatgacha musiqa. 10 daqiqa zaryad 2.5 soatga yetadi.",
    'Мощная колонка для большой компании и одновременно пауэрбанк: заряжает ваш телефон. Играет целые сутки — до 28 часов. 10 минут зарядки хватает на 2,5 часа.',
    watt(45), ['24 soat + 4 soat Playtime Boost', '24 ч + 4 ч в режиме Playtime Boost'], ['Telefonni zaryadlaydi (powerbank)', 'Заряжает телефон (пауэрбанк)'], fast(10, 2.5), water('IP68'), AURACAST),
  'beats-pill': i(
    "Beats'ning ovali kolonkasi: 20° qiyalikda turib, ovozni to'g'ri sizga yo'naltiradi. USB-C orqali lossless musiqa, ikkita Pill'ni esa stereo juftlik qilib ulash mumkin.",
    'Овальная колонка Beats: наклон 20° направляет звук прямо на слушателя. По USB-C играет музыку без потерь, а две колонки Pill можно объединить в стереопару.',
    play(24), fast(10, 2), ['USB-C orqali lossless ovoz', 'Звук без потерь по USB-C'], ["2 ta Pill'ni stereo ulash", 'Стереопара из двух Pill'], ['Telefonni zaryadlaydi', 'Может зарядить телефон'], ['Suvga chidamli korpus', 'Влагозащищённый корпус'], weight(680)),
  'harman-kardon-onyx-studio-9': i(
    "Uy interyerini bezaydigan dumaloq dizaynli kolonka. 120 mm vufer chuqur bass, uchta tvitter esa xonani to'ldiruvchi keng ovoz beradi. Ichki batareya bilan boshqa xonaga ko'chirish oson.",
    'Круглая дизайнерская колонка, которая украсит интерьер. Вуфер 120 мм даёт глубокий бас, а три твитера наполняют звуком всю комнату. Благодаря батарее её легко перенести в другую комнату.',
    watt(50), ['120 mm vufer + 3 ta tvitter', 'Вуфер 120 мм + 3 твитера'], play(8), AURACAST, MULTI),
  'harman-kardon-go-play-3': i(
    "Katta xona va hovli uchun 160 W kuchli premium kolonka. Metall tutqichi bilan olib yurasiz, 8 soatgacha rozetkasiz ishlaydi. Mehmondorchilik va bazmlarga mos.",
    'Мощная премиальная колонка на 160 Вт для большой комнаты и двора. Переносится за ручку и работает до 8 часов без розетки. Подойдёт для гостей и праздников.',
    watt(160), play(8), ['43 Hz – 20 kHz — chuqur bass', '43 Гц – 20 кГц — глубокий бас'], ['USB orqali telefonni zaryadlaydi', 'Заряжает телефон по USB'], ['Vazni 4.7 kg, tutqichi bor', 'Вес 4,7 кг, есть ручка'], bt('5.2')),
};
