import { info as i, amoled, battery, battery2, hours, GPS, GPS2, NO_GPS, CALLS, ECG, HEALTH, SWIM5, SWIM10, SAPPHIRE, water, weight, dive, ANDROID, BOTH_OS, bt } from './helpers.js';

const NFC = ['NFC', 'NFC'];
const ESIM = ["eSIM — telefonsiz ham aloqada", 'eSIM — связь без телефона'];
const TITAN = ['Titan korpus', 'Титановый корпус'];
const STEEL = ["Zanglamas po'lat korpus", 'Корпус из нержавеющей стали'];
const ALU = ['Yengil alyuminiy korpus', 'Лёгкий алюминиевый корпус'];
const WEAR = ['Wear OS: Google Play ilovalari', 'Wear OS: приложения из Google Play'];
const WEAR7 = ['Wear OS 7: Google Play ilovalari', 'Wear OS 7: приложения из Google Play'];
const TORCH = ["O'rnatilgan fonar", 'Встроенный фонарик'];
const IP69 = ['5 ATM va IP69 himoya', 'Защита 5 ATM и IP69'];
const gpsHours = (h) => [`GPS bilan ${h} soatgacha`, `До ${h} ч с GPS`];
const storage = (gb) => [`${gb} GB xotira`, `${gb} ГБ памяти`];
const sapphireAmoled = (size, nit) => [`${size}″ AMOLED, ${nit} nit, sapfir oyna`, `AMOLED ${String(size).replace('.', ',')}″, ${nit} нит, сапфировое стекло`];

export default {
  // ── Huawei ──────────────────────────────────────
  'huawei-watch-fit-4': i(
    "To'rtburchak ekranli, juda yengil (27 g) sport soati. Ekrani quyoshda ham yaxshi ko'rinadi, GPS'i esa yugurish yo'lingizni telefonsiz chizib beradi. Har kunlik taqish uchun qulay.",
    'Очень лёгкие (27 г) спортивные часы с прямоугольным экраном. Экран хорошо виден на солнце, а GPS записывает маршрут пробежки без телефона. Удобны на каждый день.',
    amoled(1.82, 2000), battery2(10, 7), GPS2, CALLS, HEALTH, SWIM5, BOTH_OS),
  'huawei-watch-fit-5': i(
    "Fit 4'ning yangilangani: ekrani yorqinroq (2500 nit), Bluetooth 6.0 va teri haroratini o'lchash qo'shilgan. Mini-Workout ish orasida qisqa mashqlarni ko'rsatib turadi.",
    'Обновлённая версия Fit 4: экран ярче (2500 нит), добавлены Bluetooth 6.0 и измерение температуры кожи. Функция Mini-Workout подсказывает короткие упражнения между делами.',
    amoled(1.82, 2500), battery2(10, 7), ['Mini-Workout qisqa mashqlar', 'Короткие тренировки Mini-Workout'], GPS2, ['Teri haroratini kuzatish', 'Контроль температуры кожи'], SWIM5, weight(27)),
  'huawei-watch-fit-5-pro': i(
    "Fit seriyasining eng mukammali: titan halqa, sapfir oyna va 3000 nitli LTPO ekran. Oddiy Fit 5'dan farqi — EKG olish va 40 metrgacha sho'ng'ish imkoniyati.",
    'Топ серии Fit: титановый безель, сапфировое стекло и LTPO-экран на 3000 нит. Отличие от обычных Fit 5 — снятие ЭКГ и погружения до 40 метров.',
    amoled(1.92, 3000), ['Titan halqa va sapfir oyna', 'Титановый безель и сапфировое стекло'], ECG, battery2(10, 7), dive(40), ["60 daqiqada to'liq zaryad", 'Полная зарядка за 60 минут'], weight(30.4)),
  'huawei-watch-gt-cyber': i(
    "Korpusini almashtirsa bo'ladigan noodatiy soat: ichki moduli chiqadi va boshqa dizayndagi korpusga qo'yiladi. Kiyimingizga qarab ko'rinishini bir zumda o'zgartirasiz.",
    'Необычные часы со сменным корпусом: модуль вынимается и вставляется в корпус другого дизайна. Внешний вид можно менять под одежду за секунды.',
    ['Almashtiriladigan korpus', 'Сменный корпус'], amoled(1.32), battery2(7, 4), GPS, CALLS, ['Simsiz zaryadlanadi', 'Беспроводная зарядка'], SWIM5),
  'huawei-watch-gt-5-pro-42': i(
    "Keramika korpusli nafis 42 mm soat — tirnalishga juda chidamli. Ingichka qo'lga mos, ayni paytda EKG va 40 metrgacha sho'ng'ish kabi Pro imkoniyatlari bor.",
    'Изящные часы 42 мм в керамическом корпусе, очень устойчивом к царапинам. Подходят для тонкого запястья и при этом имеют функции Pro: ЭКГ и погружения до 40 м.',
    ['Keramika korpus', 'Керамический корпус'], ['1.32″ AMOLED, sapfir oyna', 'AMOLED 1,32″, сапфировое стекло'], ECG, battery2(7, 5), dive(40), ['5 ATM va IP69K himoya', 'Защита 5 ATM и IP69K'], weight(44)),
  'huawei-watch-gt-6-41': i(
    "GT 6'ning kichik o'lchami — ingichka qo'l uchun. Klassik ko'rinish, 37.5 g yengil korpus va ikki haftagacha batareya. Kundalik kiyimga ham, sportga ham yarashadi.",
    'Компактная версия GT 6 для тонкого запястья. Классический вид, лёгкий корпус 37,5 г и до двух недель без зарядки. Подходит и к одежде, и к спорту.',
    amoled(1.32, 3000), battery2(14, 7), STEEL, GPS2, CALLS, HEALTH, IP69),
  'huawei-watch-gt-6-46': i(
    "GT 6'ning katta o'lchami: 1.47″ ekran va uch haftagacha batareya. Velosipedchilar uchun quvvat hisobi, yuguruvchilar uchun aniq GPS bor — ochiq havoda 40 soatgacha yozib boradi.",
    'Большая версия GT 6: экран 1,47″ и до трёх недель без зарядки. Для велосипедистов — расчёт мощности, для бегунов — точный GPS с записью до 40 часов.',
    amoled(1.47, 3000), battery2(21, 12), gpsHours(40), STEEL, CALLS, HEALTH, IP69),
  'huawei-watch-gt-6-pro': i(
    "GT 6'ning Pro versiyasi: titan korpus va sapfir oyna zarba hamda tirnalishga chidamli. EKG, golf xaritalari va 40 metrgacha sho'ng'ish rejimi qo'shilgan.",
    'Pro-версия GT 6: титановый корпус и сапфировое стекло устойчивы к ударам и царапинам. Добавлены ЭКГ, карты гольф-полей и режим погружений до 40 метров.',
    ['Titan korpus, sapfir oyna', 'Титановый корпус, сапфировое стекло'], amoled(1.47, 3000), ECG, battery2(21, 12), dive(40), ['Golf va trail xaritalari', 'Карты для гольфа и трейла'], weight(54.7)),
  'huawei-watch-gt-7-41': i(
    "Yangi GT 7'ning ixcham 41 mm o'lchami. Sapfir oynasi tirnalishga chidamli, Physical Readiness Score esa bugun mashq qilish yoki dam olish kerakligini aytib beradi.",
    'Компактная версия новых GT 7 — 41 мм. Сапфировое стекло устойчиво к царапинам, а показатель Physical Readiness Score подсказывает, тренироваться сегодня или отдыхать.',
    amoled(1.32, 3000), SAPPHIRE, battery2(14, 7), ['Tanangiz tayyorligini baholash', 'Оценка готовности организма'], GPS2, NFC, IP69),
  'huawei-watch-gt-7-46': i(
    "Katta ekranli yangi GT 7: chang'i va velosiped uchun maxsus rejimlar, trail yugurishda 51 soatgacha GPS. Oddiy foydalanishda uch haftagacha zaryadsiz ishlaydi.",
    'Новые GT 7 с большим экраном: специальные режимы для лыж и велосипеда, до 51 часа GPS в трейле. При обычном использовании — до трёх недель без зарядки.',
    amoled(1.47, 3000), SAPPHIRE, battery2(21, 12), ['Trail rejimida 51 soatgacha', 'До 51 ч в режиме трейла'], ["Chang'i va velosiped rejimlari", 'Режимы для лыж и велосипеда'], CALLS, IP69),
  'huawei-watch-gt-7-pro': i(
    "GT 7 seriyasining eng kuchlisi: titan korpus va nano-keramika halqa. EKG oladi, chuqurlik datchigi bilan 40 metrgacha sho'ng'ishni kuzatadi. 95 daqiqada to'liq zaryad bo'ladi.",
    'Старшая модель серии GT 7: титановый корпус и безель из нанокерамики. Снимает ЭКГ, а датчик глубины сопровождает погружения до 40 метров. Полная зарядка за 95 минут.',
    ['Titan korpus, keramika halqa', 'Титановый корпус, керамический безель'], sapphireAmoled(1.47, 3000), ECG, battery2(21, 12), dive(40), ['Trail rejimida 51 soatgacha', 'До 51 ч в режиме трейла'], weight(55.5)),
  'huawei-watch-4-pro': i(
    "Telefonsiz ham ishlaydigan premium titan soat: eSIM orqali o'zi qo'ng'iroq qiladi va internetga chiqadi. Sapfir oyna va LTPO ekran bilan ishbilarmon uslubga mos.",
    'Премиальные титановые часы, которые работают и без телефона: с eSIM сами звонят и выходят в интернет. Сапфировое стекло и LTPO-экран — для делового стиля.',
    ESIM, ['1.5″ LTPO AMOLED, sapfir oyna', 'LTPO AMOLED 1,5″, сапфировое стекло'], TITAN, ECG, ['4.5 kun, tejamkor rejimda 21 kungacha', '4,5 дня, в экономном режиме — до 21 дня'], dive(30), weight(65)),
  'huawei-watch-5': i(
    "Barmoq bilan bosib sog'liqni tekshiradigan soat: X-TAP datchigi yurak urishi, SpO₂ va EKG'ni bir teginishda o'lchaydi. eSIM bilan telefonsiz gaplashasiz, sferik sapfir oynasi esa juda chiroyli.",
    'Часы, которые проверяют здоровье касанием пальца: датчик X-TAP измеряет пульс, SpO₂ и ЭКГ. С eSIM можно говорить без телефона, а сферическое сапфировое стекло выглядит очень эффектно.',
    ['X-TAP — barmoq bilan salomatlik tekshiruvi', 'X-TAP — проверка здоровья касанием'], ['1.5″ LTPO AMOLED, 3000 nit', 'LTPO AMOLED 1,5″, 3000 нит'], ECG, ESIM, SAPPHIRE, ['4.5 kun, tejamkor rejimda 11 kungacha', '4,5 дня, в экономном режиме — до 11 дней']),
  'huawei-watch-d2': i(
    "Qon bosimini tonometrdek o'lchaydigan soat: tasmasi ichidagi havo yostiqchasi bilakni siqib o'lchaydi. 24 soat davomida, uxlayotganda ham avtomatik kuzatib boradi. Bosimi o'zgarib turadiganlar uchun.",
    'Часы, которые измеряют давление как тонометр: воздушная манжета в ремешке сжимает запястье. Автоматически следят за давлением 24 часа, даже во сне. Для тех, у кого оно скачет.',
    ["Qon bosimini manjeta bilan o'lchash", 'Измерение давления манжетой'], ['24 soatlik bosim kuzatuvi (ABPM)', 'Суточный контроль давления (ABPM)'], ECG, amoled(1.82, 1500), battery(6), CALLS, water('IP68')),
  'huawei-watch-d3': i(
    "Watch D2'ning yangi avlodi: ekrani kattaroq va ikki baravar yorqin, qon bosimini mashq paytida ham o'lchay oladi. Havo yostiqchali tasma va 24 soatlik kuzatuv saqlanib qolgan.",
    'Новое поколение Watch D2: экран больше и вдвое ярче, а давление можно измерять и при нагрузке. Воздушная манжета в ремешке и суточный контроль сохранились.',
    ["Qon bosimini manjeta bilan o'lchash", 'Измерение давления манжетой'], ['24 soat va mashq paytida kuzatuv', 'Контроль 24 часа и при нагрузке'], ECG, amoled(1.92, 3000), battery(6), bt('6.0'), weight(40)),
  'huawei-watch-ultimate-green': i(
    "Ekstremal sport va golf uchun flagman soat: korpusi sirkoniyli suyuq metalldan, halqasi ikki rangli keramikadan. 100 metrgacha sho'ng'ishga chidaydi, 15 000 dan ortiq golf maydoni xaritasi bor.",
    'Флагманские часы для экстремального спорта и гольфа: корпус из жидкого металла на основе циркония, двухцветный керамический безель. Выдерживают погружения до 100 метров и хранят более 15 000 карт гольф-полей.',
    ['Suyuq metall korpus, keramika halqa', 'Корпус из жидкого металла, керамический безель'], dive(100), ['15 000+ golf maydoni xaritasi', '15 000+ карт гольф-полей'], ['1.5″ LTPO ekran, sapfir oyna', 'LTPO-экран 1,5″, сапфировое стекло'], battery(14), ["60 daqiqada to'liq zaryad", 'Полная зарядка за 60 минут']),
  'huawei-watch-ultimate-2': i(
    "Huawei'ning eng kuchli soati: 150 metrgacha sho'ng'iydi va suv ostida sonar orqali boshqa soatga xabar yubora oladi. eSIM, EKG va X-TAP datchigi bilan quruqlikda ham to'liq mustaqil.",
    'Самые мощные часы Huawei: погружаются до 150 метров и под водой передают сообщения на другие часы с помощью сонара. С eSIM, ЭКГ и датчиком X-TAP полностью самостоятельны и на суше.',
    dive(150), ['Suv ostida sonar orqali aloqa', 'Связь под водой через сонар'], ['1.5″ LTPO, 3500 nit, sapfir oyna', 'LTPO 1,5″, 3500 нит, сапфировое стекло'], ESIM, ['EKG va X-TAP datchigi', 'ЭКГ и датчик X-TAP'], ["Golf va chang'i rejimlari", 'Режимы для гольфа и лыж'], weight(80.5)),
  'huawei-watchbuds-2': i(
    "Ikkitasi bittada: qopqog'ini ochsangiz, ichida simsiz quloqchinlar turadi. Har biri 4 g va shovqinni bostiradi. Alohida quti ko'tarib yurish shart emas — hammasi qo'lingizda.",
    'Два в одном: откройте крышку — внутри лежат беспроводные наушники. Каждый весит 4 г и умеет подавлять шум. Отдельный кейс не нужен — всё на запястье.',
    ['Soat ichida 2 ta simsiz quloqchin', 'Беспроводные наушники внутри часов'], ['Quloqchin: 4 soatgacha, ANC bilan 3 soat', 'Наушники: до 4 ч, с ANC — до 3 ч'], ['1.5″ LTPO AMOLED, 3000 nit', 'LTPO AMOLED 1,5″, 3000 нит'], TITAN, ['Soat 3 kungacha ishlaydi', 'Часы работают до 3 дней'], GPS, NFC),

  // ── Samsung ─────────────────────────────────────
  'samsung-galaxy-watch8-40': i(
    "Galaxy Watch8'ning kichik 40 mm o'lchami — ingichka qo'l uchun, atigi 30 g. Qalinligi 8.6 mm, kechasi ham bezovta qilmaydi. Samsung telefoni borlar uchun qulay kundalik soat.",
    'Компактные Galaxy Watch8 40 мм для тонкого запястья — всего 30 г. Толщина 8,6 мм, не мешают даже во сне. Удобные часы на каждый день для владельцев Samsung.',
    amoled(1.34, 3000), SAPPHIRE, hours(40), ['Exynos W1000, 2/32 GB', 'Exynos W1000, 2/32 ГБ'], WEAR, HEALTH, ANDROID),
  'samsung-galaxy-watch8-44': i(
    "Galaxy Watch8'ning katta 44 mm o'lchami: ekrani kengroq (1.47″), batareyasi kattaroq (435 mAh). Xabarlarni o'qish va xaritadan foydalanish qulayroq. O'rtacha va katta qo'l uchun.",
    'Большие Galaxy Watch8 44 мм: экран шире (1,47″), батарея ёмче (435 мА·ч). Удобнее читать сообщения и смотреть карту. Для среднего и крупного запястья.',
    amoled(1.47, 3000), ['435 mAh — 40 soatgacha', '435 мА·ч — до 40 ч'], SAPPHIRE, ['Exynos W1000, 2/32 GB', 'Exynos W1000, 2/32 ГБ'], WEAR, HEALTH, ANDROID),
  'samsung-galaxy-watch8-classic': i(
    "Klassik soat ko'rinishi va mashhur aylanadigan halqa: menyuni halqani burab boshqarasiz. Po'lat korpusli, Quick Button tugmasi bilan mashg'ulotni bir bosishda boshlaysiz.",
    'Классический вид и знаменитый вращающийся безель: меню листается поворотом кольца. Стальной корпус, а кнопка Quick Button запускает тренировку одним нажатием.',
    ['Aylanadigan halqa', 'Вращающийся безель'], amoled(1.34, 3000), ["Zanglamas po'lat, sapfir oyna", 'Нержавеющая сталь, сапфировое стекло'], hours(40), ['EKG va qon bosimi (Galaxy telefoni bilan)', 'ЭКГ и давление (со смартфоном Galaxy)'], ['5 ATM va IP68 himoya', 'Защита 5 ATM и IP68'], ANDROID),
  'samsung-galaxy-watch9-40': i(
    "Samsung'ning yangi avlod soati, ixcham 40 mm o'lchamda. Watch8'dan farqi — yangi Snapdragon protsessori va kattaroq batareya (325 o'rniga 390 mAh).",
    'Часы Samsung нового поколения в компактном размере 40 мм. Отличия от Watch8 — новый процессор Snapdragon и более ёмкая батарея (390 вместо 325 мА·ч).',
    amoled(1.34, 3000), ['Snapdragon Wear Elite, 2/32 GB', 'Snapdragon Wear Elite, 2/32 ГБ'], ['Ekran doim yoniq holda 30 soatgacha', 'До 30 ч с постоянно включённым экраном'], SAPPHIRE, WEAR7, weight(31.5), ANDROID),
  'samsung-galaxy-watch9-44': i(
    "Galaxy Watch9'ning katta ekranli 44 mm versiyasi. 1.47″ ekran va 445 mAh batareya — sport, xarita va xabarlar uchun qulayroq. Shunga qaramay vazni atigi 34 g.",
    'Galaxy Watch9 с большим экраном, 44 мм. Экран 1,47″ и батарея 445 мА·ч удобнее для спорта, карт и сообщений. При этом вес всего 34 г.',
    amoled(1.47, 3000), ['Ekran doim yoniq holda 30 soatgacha', 'До 30 ч с постоянно включённым экраном'], ['Snapdragon Wear Elite, 2/32 GB', 'Snapdragon Wear Elite, 2/32 ГБ'], SAPPHIRE, WEAR7, HEALTH, ANDROID),
  'samsung-galaxy-watch-ultra': i(
    "Tog', dengiz va marafon uchun yaratilgan titan Galaxy soati. 10 ATM suv bosimiga chidaydi, tejamkor rejimda 100 soatgacha ishlaydi. Alohida Quick Button sport rejimini darhol ochadi.",
    'Титановые часы Galaxy для гор, моря и марафонов. Выдерживают давление воды до 10 ATM, в экономном режиме работают до 100 часов. Отдельная кнопка Quick Button сразу запускает тренировку.',
    ['47 mm titan korpus, 60.5 g', 'Титановый корпус 47 мм, 60,5 г'], ['3000 nitli yorqin ekran', 'Яркий экран 3000 нит'], ['Tejamkor rejimda 100 soatgacha', 'До 100 ч в экономном режиме'], ['10 ATM va IP68 himoya', 'Защита 10 ATM и IP68'], WEAR, ANDROID),
  'samsung-galaxy-watch-ultra-2': i(
    "Ultra'ning ikkinchi avlodi: batareyasi 800 mAh ga o'sib, 80 soatgacha yetadi, ekrani esa 5000 nit — quyosh tagida ham bemalol ko'rinadi. LTE bilan telefonsiz ham aloqada bo'lasiz.",
    'Второе поколение Ultra: батарея выросла до 800 мА·ч и держит до 80 часов, а экран в 5000 нит отлично виден под солнцем. С LTE остаётесь на связи и без телефона.',
    ['1.52″ ekran, 5000 nit', 'Экран 1,52″, 5000 нит'], ['800 mAh — 80 soatgacha', '800 мА·ч — до 80 ч'], ['30 daqiqada 40% zaryad', '40% заряда за 30 минут'], ['LTE — telefonsiz aloqa', 'LTE — связь без телефона'], ['47 mm titan, 10 ATM va IP69K', 'Титан 47 мм, 10 ATM и IP69K'], ['Snapdragon Wear Elite, 2/64 GB', 'Snapdragon Wear Elite, 2/64 ГБ'], ANDROID),

  // ── Amazfit / Zepp ──────────────────────────────
  'amazfit-balance': i(
    "Ish va sport muvozanati uchun soat: ko'rinishi sipo, ichida esa ko'plab sport rejimlari bor. Ertalab tanangiz qanchalik dam olganini ko'rsatadi. Bir zaryadda ikki haftagacha.",
    'Часы для баланса работы и спорта: сдержанный вид и множество спортивных режимов внутри. Утром показывают, насколько вы восстановились. До двух недель на одном заряде.',
    amoled(1.5), battery(14), GPS, CALLS, HEALTH, SWIM5, BOTH_OS),
  'amazfit-balance-2': i(
    "Balance'ning mustahkamroq avlodi: sapfir oyna, 10 ATM himoya va 45 metrgacha sho'ng'ish. Batareya ham uch haftagacha uzaygan. Ofisda ham, dengizda ham bir xil yaxshi.",
    'Более прочное поколение Balance: сапфировое стекло, защита 10 ATM и погружения до 45 метров. Батареи хватает до трёх недель. Одинаково хороши в офисе и на море.',
    sapphireAmoled(1.5, 2000), battery(21), dive(45), SWIM10, GPS, BOTH_OS),
  'amazfit-balance-3': i(
    "Seriyaning eng yangisi: 3000 nitli ekran, 64 GB xotira (musiqa va xaritalar uchun) va Zepp OS 6. Karnay-mikrofoni bor — qo'ng'iroqqa soatdan javob berasiz.",
    'Новинка серии: экран 3000 нит, 64 ГБ памяти для музыки и карт и система Zepp OS 6. Есть динамик и микрофон — можно отвечать на звонки с часов.',
    sapphireAmoled(1.5, 3000), battery2(21, 10), storage(64), CALLS, NFC, SWIM10),
  'amazfit-active-max': i(
    "Katta yorqin ekran va juda uzoq batareya: bir zaryadda 25 kungacha. GPS yoqilgan holda 64 soatgacha yozadi — uzoq yurish va velosiped uchun yetarli. Vazni esa atigi 39.5 g.",
    'Большой яркий экран и очень долгая работа: до 25 дней на одном заряде. С включённым GPS — до 64 часов, хватит на долгий поход или велопоездку. При этом вес всего 39,5 г.',
    amoled(1.5, 3000), battery2(25, 13), gpsHours(64), weight(39.5), HEALTH, SWIM5),
  'amazfit-active-3-premium': i(
    "Yuguruvchilar uchun nafis po'lat soat: mashg'ulot rejasi, yugurish sur'ati va tiklanishni ko'rsatib boradi. Sapfir oynali 45 mm korpus kostyum bilan ham yarashadi.",
    'Элегантные стальные часы для бегунов: план тренировок, темп и восстановление. Корпус 45 мм с сапфировым стеклом подойдёт и к костюму.',
    sapphireAmoled(1.32, 3000), STEEL, battery2(12, 7), ['Yugurish uchun maxsus rejimlar', 'Специальные функции для бега'], GPS, weight(38), SWIM5),
  'amazfit-t-rex-3': i(
    "Zarbaga chidamli sayohat soati: po'lat halqa, 10 ATM himoya va 27 kungacha batareya. Tog'ga chiqish, baliq ovi va dala ishlari uchun. Oflayn xaritada yo'lni ko'rsatadi.",
    'Ударопрочные часы для путешествий: стальной безель, 10 ATM и до 27 дней работы. Для гор, рыбалки и работы в поле. Показывают маршрут на офлайн-карте.',
    ["316L po'lat halqa", 'Безель из стали 316L'], amoled(1.5, 2000), battery2(27, 13), gpsHours(42), ['Oflayn xaritalar', 'Офлайн-карты'], dive(45), SWIM10),
  'amazfit-t-rex-3-pro': i(
    "T-Rex 3'ning premium versiyasi: halqasi Grade 5 titandan, oynasi sapfir. Ikki rangli fonari tunda chodirda yoki so'qmoqda juda asqotadi.",
    'Премиальная версия T-Rex 3: безель из титана Grade 5 и сапфировое стекло. Двухцветный фонарик выручит ночью в палатке или на тропе.',
    ['Grade 5 titan halqa, sapfir oyna', 'Безель из титана Grade 5, сапфировое стекло'], ['3000 nitli AMOLED ekran', 'AMOLED-экран 3000 нит'], ['2 rangli fonar', 'Двухцветный фонарик'], battery(25), gpsHours(38), dive(45), SWIM10),
  'amazfit-t-rex-ultra-2': i(
    "Ekspeditsiya darajasidagi soat: 870 mAh batareya 30 kungacha yetadi, 64 GB xotiraga oflayn xaritalar sig'adi. Yo'ldan adashsangiz, marshrutni o'zi qayta hisoblaydi.",
    'Часы экспедиционного уровня: батарея 870 мА·ч держит до 30 дней, а в 64 ГБ памяти помещаются офлайн-карты. Если сбились с пути, маршрут перестраивается автоматически.',
    ['Grade 5 titan, sapfir oyna', 'Титан Grade 5, сапфировое стекло'], battery2(30, 15), ['Oflayn xarita, marshrutni qayta hisoblash', 'Офлайн-карты с перестроением маршрута'], gpsHours(50), TORCH, storage(64), SWIM10),
  'amazfit-t-rex-dual-solar': i(
    "Quyoshdan zaryadlanadigan soat: old va orqa tomonida quyosh paneli bor. Kuniga 3 soat quyoshda batareya 51 kungacha cho'ziladi. −30 °C sovuqda ham ishlaydi — uzoq safarlar uchun.",
    'Часы с подзарядкой от солнца: панели спереди и сзади. При 3 часах солнца в день работают до 51 дня. Выдерживают мороз до −30 °C — для долгих путешествий.',
    ['Ikki tomonlama quyosh paneli', 'Солнечные панели с двух сторон'], ['25 kun, quyosh bilan 51 kungacha', '25 дней, с солнцем — до 51 дня'], sapphireAmoled(1.32, 3000), ['Titan halqa', 'Титановый безель'], ['−30 °C sovuqda ham ishlaydi', 'Работают при −30 °C'], storage(64), SWIM10),
  'amazfit-cheetah-2-pro': i(
    "Marafonchilar uchun yengil titan soat: 45.6 g, qo'lda deyarli sezilmaydi. GPS bilan 31 soatgacha yozadi, tongda yugurish uchun fonari ham bor.",
    'Лёгкие титановые часы для марафонцев: 45,6 г почти не чувствуются на руке. Записывают до 31 часа с GPS, есть фонарик для утренних пробежек.',
    ['48 mm titan korpus, 45.6 g', 'Титановый корпус 48 мм, 45,6 г'], sapphireAmoled(1.32, 3000), battery(20), gpsHours(31), TORCH, storage(32), SWIM5),
  'amazfit-cheetah-2-ultra': i(
    "Ultramarafon va tog' yugurishi uchun: GPS bilan 60 soatgacha, balandlik chiziqli xaritalar va 6 ta sun'iy yo'ldosh tizimi. Cheetah 2 Pro'dan kattaroq ekran va ikki baravar ko'p xotira.",
    'Для ультрамарафонов и горного бега: до 60 часов с GPS, карты с рельефом и 6 спутниковых систем. По сравнению с Cheetah 2 Pro — больше экран и вдвое больше памяти.',
    sapphireAmoled(1.5, 3000), battery(30), gpsHours(60), ['Balandlik chiziqli xaritalar', 'Карты с рельефом местности'], GPS2, ['Titan korpus, 52 g', 'Титановый корпус, 52 г'], storage(64)),
  'zepp-e-42': i(
    "Yupqa va nafis dumaloq soat — sportdan ko'ra kundalik taqinchoq sifatida. Bildirishnomalar, qadamlar, uyqu va yurak urishini ko'rsatadi. 32 g, ingichka qo'lga mos.",
    'Тонкие и изящные круглые часы — скорее аксессуар на каждый день, чем спортивный прибор. Показывают уведомления, шаги, сон и пульс. 32 г, подходят для тонкого запястья.',
    ['1.28″ dumaloq AMOLED ekran', 'Круглый AMOLED-экран 1,28″'], battery(7), HEALTH, ['11 ta sport rejimi', '11 спортивных режимов'], NO_GPS, SWIM5, weight(32)),

  // ── CMF ─────────────────────────────────────────
  'cmf-watch-pro-2': i(
    "Halqasini almashtirib, ko'rinishini o'zgartirsa bo'ladigan hamyonbop soat. GPS, Bluetooth qo'ng'iroq va AMOLED ekran — bu narxda kam uchraydigan to'plam.",
    'Доступные часы со сменными безелями — легко менять внешний вид. GPS, звонки по Bluetooth и AMOLED-экран — редкий набор за такую цену.',
    ['Almashtiriladigan halqalar', 'Сменные безели'], amoled(1.32, 620), battery(11), GPS, CALLS, water('IP68')),
  'cmf-watch-3-pro': i(
    "Watch Pro 2'ning davomi: ekrani kattaroq, GPS'i ikki chastotali va aniqroq, batareya 13 kungacha. AI murabbiy yugurish uchun shaxsiy reja tuzib beradi.",
    'Продолжение Watch Pro 2: экран больше, двухдиапазонный GPS точнее, батареи хватает до 13 дней. ИИ-тренер составляет личный план пробежек.',
    amoled(1.43, 670), battery(13), GPS2, ['AI yugurish murabbiyi', 'ИИ-тренер по бегу'], CALLS, water('IP68')),

  // ── Redmi ───────────────────────────────────────
  'redmi-watch-5-active': i(
    "Eng arzon katta ekranli soat: 2″ ekran, qo'ng'iroqqa javob berish va 18 kungacha batareya. Ekrani LCD, GPS'i yo'q — lekin bildirishnoma, qadam va uyqu uchun hammasi yetarli.",
    'Самые доступные часы с большим экраном: 2″, звонки и до 18 дней работы. Экран LCD и нет GPS, но для уведомлений, шагов и сна есть всё нужное.',
    ['2″ LCD ekran', 'LCD-экран 2″'], battery(18), CALLS, HEALTH, NO_GPS, weight(30.6)),
  'redmi-watch-5-lite': i(
    "Watch 5 Active'dan farqi: ekrani rangdor AMOLED va o'z GPS'i bor. Yugurishga telefonsiz chiqsangiz ham masofa aniq yoziladi. 18 kungacha batareya.",
    'Отличие от Watch 5 Active — яркий AMOLED-экран и собственный GPS. Дистанция точно записывается, даже если бежать без телефона. До 18 дней работы.',
    amoled(1.96), GPS, battery(18), CALLS, HEALTH, weight(29.2)),
  'redmi-watch-6-active': i(
    "Yangi avlodning boshlang'ich modeli: AMOLED ekranli va juda yengil — 26 g. Qo'ng'iroq, xabar va salomatlikni kuzatish uchun oddiy, ishonchli soat.",
    'Базовая модель нового поколения: с AMOLED-экраном и очень лёгкая — 26 г. Простые и надёжные часы для звонков, сообщений и контроля здоровья.',
    amoled(1.85, 1200), battery2(18, 12), CALLS, HEALTH, weight(26)),
  'redmi-watch-6-lite': i(
    "Watch 6 oilasining o'rtancha modeli: 1.96″ yorqin AMOLED, o'rnatilgan GPS va kompas. Yugurish va sayohatni telefonsiz kuzatmoqchi bo'lganlar uchun hamyonbop tanlov.",
    'Средняя модель семейства Watch 6: яркий AMOLED 1,96″, встроенный GPS и компас. Доступный выбор для тех, кто бегает и путешествует без телефона.',
    amoled(1.96, 1500), ["O'rnatilgan GPS va kompas", 'Встроенный GPS и компас'], battery2(18, 12), CALLS, HEALTH, weight(27.8)),
  'redmi-watch-6': i(
    "Redmi soatlarining eng kattasi: 2.07″ AMOLED, alyuminiy korpus va 24 kungacha batareya. Ekrani 60 Hz — silliq ishlaydi, 2000 nit yorqinlik quyoshda ham yetarli.",
    'Самые большие часы Redmi: AMOLED 2,07″, алюминиевый корпус и до 24 дней работы. Экран 60 Гц плавный, а 2000 нит хватает даже на солнце.',
    amoled(2.07, 2000), battery2(24, 12), ALU, GPS, CALLS, HEALTH, bt('5.4')),
};
