// Mahsulot tavsiflari uchun yordamchilar: har bir matn [uz, ru] juftligi.
// Takrorlanadigan xususiyatlar shu yerda — hamma mahsulotda bir xil yoziladi.

/** Ruscha sonlarda kasr vergul bilan yoziladi */
const r = (x) => String(x).replace(/(\d)\.(\d)/g, '$1,$2');
const days = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'дня' : 'дней');

/** info(uz, ru, ...xususiyatlar) */
export const info = (uz, ru, ...features) => ({ uz, ru, features });

// ── Ovoz ──────────────────────────────────────────
export const ANC = ['Faol shovqinni bostirish (ANC)', 'Активное шумоподавление (ANC)'];
export const ANC_ADAPTIVE = ['Moslashuvchan shovqinni bostirish (ANC)', 'Адаптивное шумоподавление (ANC)'];
export const ancDb = (n) => [`Shovqinni ${n} dB gacha bostiradi (ANC)`, `Шумоподавление до ${n} дБ (ANC)`];
export const NO_ANC = ["Shovqinni bostirish (ANC) yo'q", 'Без активного шумоподавления (ANC)'];
/** TWS: bir zaryadda va quti bilan jami */
export const tws = (one, total) => [`${one} soatgacha, quti bilan jami ${total} soat`, `До ${r(one)} ч, с кейсом — до ${r(total)} ч`];
export const twsAnc = (one, total) => [`ANC yoqilganda: ${one} soatgacha, quti bilan ${total} soat`, `С ANC: до ${r(one)} ч, с кейсом — до ${r(total)} ч`];
export const twsTotal = (total) => [`Quti bilan jami ${total} soatgacha ishlaydi`, `До ${r(total)} ч работы с кейсом`];
export const play = (h) => [`${h} soatgacha ishlaydi`, `До ${r(h)} ч работы`];
export const playAnc = (off, on) => [`${off} soatgacha, ANC bilan ${on} soatgacha`, `До ${r(off)} ч, с ANC — до ${r(on)} ч`];
export const fast = (min, h) => [`Tez zaryad: ${min} daqiqa — ${h} soat musiqa`, `Быстрая зарядка: ${min} мин — ${r(h)} ч музыки`];
export const driver = (mm) => [`${mm} mm dinamiklar`, `Динамики ${r(mm)} мм`];
export const bt = (v) => [`Bluetooth ${v}`, `Bluetooth ${v}`];
export const MULTI = ['Bir vaqtda 2 ta qurilmaga ulanadi', 'Подключение к 2 устройствам сразу'];
export const LDAC = ['LDAC — yuqori sifatli simsiz ovoz', 'LDAC — беспроводной звук высокого качества'];
export const sweat = (ip) => [`${ip}: ter va suv sachrashidan himoya`, `${ip}: защита от пота и брызг`];
export const water = (ip) => [`${ip}: suv va changdan himoya`, `${ip}: защита от воды и пыли`];
export const FOLD = ["Yig'iladigan korpus", 'Складная конструкция'];
export const WIRELESS_CASE = ['Qutisi simsiz zaryadlanadi', 'Кейс с беспроводной зарядкой'];
export const TOUCH = ['Sensorli boshqaruv', 'Сенсорное управление'];
export const AURACAST = ["Auracast: bir nechta kolonkani birga ulash", 'Auracast: объединение нескольких колонок'];
export const watt = (w) => [`Quvvati ${w} W`, `Мощность ${w} Вт`];

// ── Soat va bilaguzuklar ──────────────────────────
export const amoled = (size, nit) => [`${size}″ AMOLED ekran${nit ? `, ${nit} nit` : ''}`, `AMOLED-экран ${r(size)}″${nit ? `, ${nit} нит` : ''}`];
export const battery = (n) => [`Batareya ${n} kungacha yetadi`, `До ${n} ${days(n)} без подзарядки`];
export const battery2 = (n, heavy) => [`Batareya ${n} kungacha, faol foydalanishda ${heavy} kun`, `До ${n} ${days(n)}, при активном использовании — до ${heavy} ${days(heavy)}`];
export const hours = (h) => [`Batareya ${h} soatgacha yetadi`, `До ${h} ч без подзарядки`];
export const GPS = ["O'rnatilgan GPS", 'Встроенный GPS'];
export const GPS2 = ['Ikki chastotali aniq GPS', 'Точный двухдиапазонный GPS'];
export const NO_GPS = ["GPS yo'q — telefon GPS'idan foydalanadi", 'Без встроенного GPS — использует GPS телефона'];
export const CALLS = ["Soatdan turib qo'ng'iroqqa javob berish", 'Звонки прямо с часов'];
export const ECG = ['EKG: yurak ritmini tekshirish', 'ЭКГ: проверка ритма сердца'];
export const HEALTH = ['Yurak urishi, SpO₂, uyqu va stressni kuzatish', 'Контроль пульса, SpO₂, сна и стресса'];
export const SWIM5 = ['5 ATM: basseynda suzish mumkin', '5 ATM: можно плавать в бассейне'];
export const SWIM10 = ["10 ATM: suzish va suv sporti uchun", '10 ATM: для плавания и водного спорта'];
export const SAPPHIRE = ['Tirnalmaydigan sapfir oyna', 'Устойчивое к царапинам сапфировое стекло'];
export const weight = (g) => [`Vazni ${g} g`, `Вес ${r(g)} г`];
export const dive = (m) => [`${m} metrgacha sho'ng'ish`, `Погружения до ${m} м`];
export const NO_SUB = ['Majburiy oylik obunasiz', 'Без обязательной подписки'];
export const ANDROID = ['Faqat Android telefonlar bilan ishlaydi', 'Работает только с Android-смартфонами'];
export const BOTH_OS = ['iPhone va Android bilan ishlaydi', 'Работает с iPhone и Android'];
