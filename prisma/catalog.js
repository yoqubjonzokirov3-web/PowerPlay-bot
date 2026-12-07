// Katalog: @PowerPlay121 Telegram kanalidagi 2026-yilgi postlardan (narxlar — USD, oxirgi post bo'yicha).
// Rasmlar: frontend/public/products/<slug>[-<rang>].webp
// `npm run db:reseed` — bazadagi katalogni shu ro'yxat bilan to'liq almashtiradi.

/** Rang kalitlari: nomi (uz) va namuna rangi */
export const COLORS = {
  black: { name: 'Qora', hex: '#1d1d1f' },
  white: { name: 'Oq', hex: '#f4f4f2' },
  silver: { name: 'Kumush', hex: '#c8cacd' },
  grey: { name: 'Kulrang', hex: '#8a8d91' },
  blue: { name: "Ko'k", hex: '#2f5fd0' },
  red: { name: 'Qizil', hex: '#d63031' },
  pink: { name: 'Pushti', hex: '#f3a6bf' },
  purple: { name: 'Binafsha', hex: '#7e5bc0' },
  green: { name: 'Yashil', hex: '#3e7b56' },
  gold: { name: 'Oltin', hex: '#d6b46e' },
  brown: { name: 'Jigarrang', hex: '#7a4f33' },
  yellow: { name: 'Sariq', hex: '#f2c94c' },
  orange: { name: "To'q sariq", hex: '#f2792b' },
  beige: { name: 'Bej', hex: '#e2d2b8' },
  army: { name: 'Xaki', hex: '#5f6b46' },
  mint: { name: 'Yalpiz', hex: '#a3dccb' },
  titanium: { name: 'Titan', hex: '#a9a59c' },
};

const CAT = {
  earbuds: 'Quloqchinlar',
  headphones: 'Naushniklar',
  speakers: 'Kolonkalar',
  watches: 'Smart soatlar',
  bands: 'Fitnes bilaguzuklar',
  rings: 'Smart uzuklar',
  chargers: 'Zaryadlovchilar',
  powerbanks: 'Powerbanklar',
  cables: 'Kabellar',
  mics: 'Mikrofonlar',
  gadgets: 'Gadjetlar',
};

const DESC = {
  earbuds: 'Simsiz (TWS) quloqchin: zaryadlash qutisi bilan, Bluetooth orqali telefonga ulanadi.',
  openEar: "Ochiq turdagi simsiz quloqchin: quloq yo'lini yopmaydi, sport va yurish uchun qulay.",
  boneConduction: "Suyak o'tkazuvchanlik texnologiyasidagi sport quloqchini: quloqni yopmaydi, atrofdagi tovushlar eshitilib turadi.",
  headphones: 'Simsiz (Bluetooth) naushnik: yumshoq quloq yostiqchalari, uzoq ishlaydigan batareya.',
  speakers: 'Portativ Bluetooth kolonka.',
  homeSpeaker: "Uy uchun kuchli Bluetooth kolonka.",
  watches: 'Smart soat: bildirishnomalar, sport rejimlari, yurak urishi va uyquni kuzatish.',
  bands: 'Fitnes bilaguzuk: qadamlar, yurak urishi, uyqu va mashg\'ulotlarni kuzatadi.',
  rings: "Smart uzuk: uyqu, yurak urishi va faollikni kuzatadi, ekransiz va yengil.",
  chargers: 'Tarmoq zaryadlovchisi (adapter).',
  wireless: 'Simsiz (magnitli) zaryadlovchi.',
  powerbanks: 'Tashqi akkumulyator (powerbank).',
  cables: 'Zaryadlash va ma\'lumot uzatish kabeli.',
  mics: "Simsiz mikrofon: video, bloq va intervyu uchun.",
  gimbal: 'Smartfon uchun stabilizator (gimbal): silliq video va avtomatik kuzatish.',
  tracker: "Bluetooth treker: kalit, sumka va buyumlaringizni telefon orqali topishga yordam beradi.",
  mouse: 'Simsiz sichqoncha (Mac uchun).',
  recorder: "AI diktofon: suhbat va uchrashuvlarni yozib, matnga aylantiradi.",
};

/**
 * p(slug, name, brand, category, price, colors?, extra?)
 * colors: ['black', 'white'] yoki rangga alohida narx: [['black', 300], ['pink', 325]]
 * extra: { desc, features, bestseller, premium, query }
 */
function p(slug, name, brand, category, price, colors = [], extra = {}) {
  const list = colors.map((c) => (Array.isArray(c) ? { key: c[0], price: c[1] } : { key: c }));
  return { slug, name, brand, category, price, colors: list, ...extra };
}

const { earbuds: E, headphones: H, speakers: S, watches: W, bands: B, rings: R, chargers: C, powerbanks: P, cables: K, mics: M, gadgets: G } = CAT;

export const CATALOG = [
  // ── Quloqchinlar ──────────────────────────────────
  p('philips-tat1109', 'Philips TAT1109', 'Philips', E, 16, ['white', 'black']),
  p('philips-tat1139', 'Philips TAT1139', 'Philips', E, 16, ['white']),
  p('philips-tat2139', 'Philips TAT2139', 'Philips', E, 23, ['white']),
  p('philips-tat3509', 'Philips TAT3509', 'Philips', E, 40, ['black', 'white']),
  p('philips-tat3559', 'Philips TAT3559', 'Philips', E, 35, ['black']),
  p('philips-tat5000', 'Philips TAT5000', 'Philips', E, 45, ['black']),
  p('sony-wf-1000xm5', 'Sony WF-1000XM5', 'Sony', E, 175, [], { features: ['Faol shovqinni bostirish (ANC)'], premium: true }),
  p('sony-wf-1000xm6', 'Sony WF-1000XM6', 'Sony', E, 285, [], { features: ['Faol shovqinni bostirish (ANC)'], premium: true, bestseller: true }),
  p('soundcore-liberty-4', 'Soundcore Liberty 4', 'Soundcore', E, 75, ['black', 'white']),
  p('huawei-freebuds-6i', 'Huawei FreeBuds 6i', 'Huawei', E, 65, ['black', 'white']),
  p('huawei-freebuds-pro-4', 'Huawei FreeBuds Pro 4', 'Huawei', E, 100, ['silver', 'black', 'green']),
  p('huawei-freebuds-pro-5', 'Huawei FreeBuds Pro 5', 'Huawei', E, 130, ['blue', 'white', 'gold', 'black'], { bestseller: true }),
  p('huawei-freeclip-2', 'Huawei FreeClip 2', 'Huawei', E, 120, ['blue', 'black', 'white', 'gold'], { desc: DESC.openEar }),
  p('oneplus-buds-3', 'OnePlus Buds 3', 'OnePlus', E, 65, ['blue', 'black']),
  p('oneplus-buds-4', 'OnePlus Buds 4', 'OnePlus', E, 73, ['black', 'green']),
  p('oneplus-buds-pro-3', 'OnePlus Buds Pro 3', 'OnePlus', E, 120, ['silver', 'black', 'blue']),
  p('beats-powerbeats-pro-2', 'Beats Powerbeats Pro 2', 'Beats', E, 205, ['black', 'beige', 'purple', 'orange'], { premium: true }),
  p('shokz-openrun-pro-2', 'Shokz OpenRun Pro 2', 'Shokz', E, 145, [], { desc: DESC.boneConduction }),
  p('shokz-openrun-pro-2-mini', 'Shokz OpenRun Pro 2 Mini', 'Shokz', E, 145, [], { desc: DESC.boneConduction }),
  p('shokz-openfit-2-plus', 'Shokz OpenFit 2+', 'Shokz', E, 180, [], { desc: DESC.openEar }),
  p('shokz-openfit-se', 'Shokz OpenFit SE Bundle', 'Shokz', E, 180, [], { desc: DESC.openEar }),
  p('cmf-buds-neo', 'CMF Buds Neo', 'CMF', E, 33, ['black', 'orange', 'blue']),
  p('cmf-buds-pro-2', 'CMF Buds Pro 2', 'CMF', E, 40, ['black', 'blue', 'orange', 'silver']),
  p('cmf-clip-pro', 'CMF Clip Pro', 'CMF', E, 109, [], { desc: DESC.openEar }),
  p('samsung-galaxy-buds-core', 'Samsung Galaxy Buds Core', 'Samsung', E, 36, ['black', 'white']),
  p('samsung-galaxy-buds3-fe', 'Samsung Galaxy Buds3 FE', 'Samsung', E, 70, ['black', 'white']),
  p('samsung-galaxy-buds3-pro', 'Samsung Galaxy Buds3 Pro', 'Samsung', E, 119, ['silver', 'white']),
  p('samsung-galaxy-buds4', 'Samsung Galaxy Buds4', 'Samsung', E, 110, ['black', 'white'], { bestseller: true }),
  p('samsung-galaxy-buds4-pro', 'Samsung Galaxy Buds4 Pro', 'Samsung', E, 142, ['black', 'white']),
  p('noise-master-buds', 'Noise Master Buds', 'Noise', E, 125, ['black', 'white'], { features: ['Sound by Bose'] }),

  // ── Naushniklar ───────────────────────────────────
  p('philips-tah2209', 'Philips TAH2209', 'Philips', H, 26, ['black']),
  p('philips-tah4209', 'Philips TAH4209', 'Philips', H, 26, ['white']),
  p('philips-tah5209', 'Philips TAH5209', 'Philips', H, 29, ['white']),
  p('sony-ult-wear', 'Sony ULT Wear', 'Sony', H, 130, ['black', 'grey', 'white']),
  p('sony-wh-ch520', 'Sony WH-CH520', 'Sony', H, 33, ['black', 'blue', 'white', 'beige', 'yellow', 'pink']),
  p('sony-wh-ch720n', 'Sony WH-CH720N', 'Sony', H, 78, ['black', 'blue', 'white', 'pink']),
  p('sony-wh-1000xm5', 'Sony WH-1000XM5', 'Sony', H, 220, ['black', 'silver', 'blue'], { features: ['Faol shovqinni bostirish (ANC)'], premium: true }),
  p('sony-wh-1000xm6', 'Sony WH-1000XM6', 'Sony', H, 300, [['blue', 300], ['black', 300], ['silver', 300], ['pink', 325], ['brown', 325]], { features: ['Faol shovqinni bostirish (ANC)'], premium: true, bestseller: true }),
  p('jbl-tune-530bt', 'JBL Tune 530BT', 'JBL', H, 33, ['black', 'blue', 'white', 'beige']),
  p('jbl-tune-730bt', 'JBL Tune 730BT', 'JBL', H, 55, ['black', 'blue', 'beige']),
  p('jbl-tune-770nc', 'JBL Tune 770NC', 'JBL', H, 58, ['black', 'blue', 'white', 'purple'], { features: ['Adaptiv shovqinni bostirish (ANC)'] }),
  p('jbl-tune-780nc', 'JBL Tune 780NC', 'JBL', H, 75, ['black', 'blue', 'white'], { features: ['Shovqinni bostirish (ANC)'] }),
  p('jbl-live-770nc', 'JBL Live 770NC', 'JBL', H, 125, ['black', 'blue', 'white', 'beige'], { features: ['Adaptiv shovqinni bostirish (ANC)'] }),
  p('jbl-live-780nc', 'JBL Live 780NC', 'JBL', H, 155, ['black', 'blue', 'white'], { features: ['Shovqinni bostirish (ANC)'] }),
  p('jbl-project-rock-over-ear', 'Under Armour Project Rock Over-Ear', 'JBL', H, 190, [], { desc: "JBL bilan birga ishlab chiqilgan sport naushnigi (Under Armour Project Rock)." }),
  p('beats-studio-pro', 'Beats Studio Pro', 'Beats', H, 200, ['black', 'beige', 'blue', 'brown'], { features: ['Faol shovqinni bostirish (ANC)'], premium: true }),
  p('marshall-major-v', 'Marshall Major V', 'Marshall', H, 78, ['black', 'brown', 'beige']),
  p('cmf-headphone-pro', 'CMF Headphone Pro', 'CMF', H, 79, ['black', 'mint', 'white']),
  p('redmi-headphones-neo', 'Redmi Headphones Neo', 'Xiaomi', H, 40, ['black', 'white']),

  // ── Kolonkalar ────────────────────────────────────
  p('jbl-go-5', 'JBL Go 5', 'JBL', S, 48, ['black', 'blue', 'red', 'white', 'purple', 'army']),
  p('jbl-clip-5', 'JBL Clip 5', 'JBL', S, 48, ['red', 'black', 'blue', 'white', 'army', 'purple', 'pink']),
  p('jbl-grip', 'JBL Grip', 'JBL', S, 65, ['red', 'blue', 'white', 'purple', 'army', 'pink', 'black']),
  p('jbl-flip-7', 'JBL Flip 7', 'JBL', S, 89, ['black', 'blue', 'red', 'purple', 'pink', 'white', 'army'], { bestseller: true }),
  p('jbl-charge-6', 'JBL Charge 6', 'JBL', S, 128, ['black', 'blue', 'red', 'purple', 'white', 'beige'], { bestseller: true }),
  p('beats-pill', 'Beats Pill', 'Beats', S, 140),
  p('harman-kardon-onyx-studio-9', 'Harman Kardon Onyx Studio 9', 'Harman Kardon', S, 190, [], { desc: DESC.homeSpeaker }),
  p('harman-kardon-go-play-3', 'Harman Kardon Go + Play 3', 'Harman Kardon', S, 310, [], { desc: DESC.homeSpeaker, premium: true }),

  // ── Smart soatlar ─────────────────────────────────
  p('huawei-watch-fit-4', 'Huawei Watch Fit 4', 'Huawei', W, 85, ['silver', 'black', 'purple', 'gold']),
  p('huawei-watch-fit-5', 'Huawei Watch Fit 5', 'Huawei', W, 133, ['black', 'green', 'silver', 'pink', 'purple']),
  p('huawei-watch-fit-5-pro', 'Huawei Watch Fit 5 Pro', 'Huawei', W, 155, ['black', 'orange']),
  p('huawei-watch-gt-cyber', 'Huawei Watch GT Cyber', 'Huawei', W, 100),
  p('huawei-watch-gt-5-pro-42', 'Huawei Watch GT 5 Pro 42 mm (Ceramic)', 'Huawei', W, 200),
  p('huawei-watch-gt-6-41', 'Huawei Watch GT 6 41 mm', 'Huawei', W, 160, [['white', 160], ['purple', 165], ['gold', 195]], { bestseller: true }),
  p('huawei-watch-gt-6-46', 'Huawei Watch GT 6 46 mm', 'Huawei', W, 145, [['black', 145], ['brown', 150], ['green', 150]], { bestseller: true }),
  p('huawei-watch-gt-6-pro', 'Huawei Watch GT 6 Pro', 'Huawei', W, 225, [['black', 225], ['brown', 225], ['titanium', 285]]),
  p('huawei-watch-gt-7-41', 'Huawei Watch GT 7 41 mm', 'Huawei', W, 165, [['blue', 165], ['pink', 165], ['gold', 165], ['white', 175]]),
  p('huawei-watch-gt-7-46', 'Huawei Watch GT 7 46 mm', 'Huawei', W, 170, ['black', 'blue', 'yellow']),
  p('huawei-watch-gt-7-pro', 'Huawei Watch GT 7 Pro 46 mm', 'Huawei', W, 205, [['yellow', 205], ['green', 205], ['black', 230]]),
  p('huawei-watch-4-pro', 'Huawei Watch 4 Pro', 'Huawei', W, 400, ['black'], { premium: true }),
  p('huawei-watch-5', 'Huawei Watch 5 46 mm', 'Huawei', W, 270, [['black', 270], ['purple', 270], ['brown', 270], ['titanium', 358]], { premium: true }),
  p('huawei-watch-d2', 'Huawei Watch D2', 'Huawei', W, 237, [['black', 237], ['blue', 250]], { features: ["Qon bosimini o'lchash"] }),
  p('huawei-watch-d3', 'Huawei Watch D3', 'Huawei', W, 320, ['black', 'white', 'gold'], { features: ["Qon bosimini o'lchash"] }),
  p('huawei-watch-ultimate-green', 'Huawei Watch Ultimate (Green)', 'Huawei', W, 470, ['green'], { premium: true }),
  p('huawei-watch-ultimate-2', 'Huawei Watch Ultimate 2', 'Huawei', W, 650, [['black', 650], ['blue', 750]], { premium: true }),
  p('huawei-watchbuds-2', 'Huawei WatchBuds 2', 'Huawei', W, 500, ['black', 'brown'], { desc: "Ichida simsiz quloqchinlari bor smart soat.", premium: true }),
  p('samsung-galaxy-watch8-40', 'Samsung Galaxy Watch8 40 mm', 'Samsung', W, 180, [['black', 180], ['white', 185]]),
  p('samsung-galaxy-watch8-44', 'Samsung Galaxy Watch8 44 mm', 'Samsung', W, 185, [['black', 190], ['white', 185]]),
  p('samsung-galaxy-watch8-classic', 'Samsung Galaxy Watch8 Classic 46 mm', 'Samsung', W, 225, [['black', 245], ['white', 225]]),
  p('samsung-galaxy-watch9-40', 'Samsung Galaxy Watch9 40 mm', 'Samsung', W, 260, [['black', 260], ['white', 265]]),
  p('samsung-galaxy-watch9-44', 'Samsung Galaxy Watch9 44 mm', 'Samsung', W, 270, [['black', 270], ['silver', 275]], { bestseller: true }),
  p('samsung-galaxy-watch-ultra', 'Samsung Galaxy Watch Ultra', 'Samsung', W, 310, [['orange', 310], ['blue', 310], ['white', 310], ['silver', 320]], { premium: true }),
  p('samsung-galaxy-watch-ultra-2', 'Samsung Galaxy Watch Ultra 2', 'Samsung', W, 410, [['silver', 410], ['black', 415]], { premium: true }),
  p('amazfit-balance', 'Amazfit Balance', 'Amazfit', W, 140, ['black', 'grey']),
  p('amazfit-balance-2', 'Amazfit Balance 2', 'Amazfit', W, 270),
  p('amazfit-balance-3', 'Amazfit Balance 3', 'Amazfit', W, 328),
  p('amazfit-active-max', 'Amazfit Active Max', 'Amazfit', W, 150),
  p('amazfit-active-3-premium', 'Amazfit Active 3 Premium', 'Amazfit', W, 165, ['black', 'gold', 'white']),
  p('amazfit-t-rex-3', 'Amazfit T-Rex 3', 'Amazfit', W, 225, ['black', 'silver', 'orange']),
  p('amazfit-t-rex-3-pro', 'Amazfit T-Rex 3 Pro', 'Amazfit', W, 370),
  p('amazfit-t-rex-ultra-2', 'Amazfit T-Rex Ultra 2', 'Amazfit', W, 475, [], { premium: true }),
  p('amazfit-t-rex-dual-solar', 'Amazfit T-Rex Dual Solar', 'Amazfit', W, 590, [], { premium: true }),
  p('amazfit-cheetah-2-pro', 'Amazfit Cheetah 2 Pro', 'Amazfit', W, 400, [], { premium: true }),
  p('amazfit-cheetah-2-ultra', 'Amazfit Cheetah 2 Ultra', 'Amazfit', W, 510, [], { premium: true }),
  p('zepp-e-42', 'Zepp E 42 mm', 'Zepp', W, 150),
  p('cmf-watch-pro-2', 'CMF Watch Pro 2', 'CMF', W, 50, ['black', 'silver', 'blue', 'orange']),
  p('cmf-watch-3-pro', 'CMF Watch 3 Pro', 'CMF', W, 68, ['black', 'silver', 'orange']),
  p('redmi-watch-5-active', 'Redmi Watch 5 Active', 'Xiaomi', W, 29, ['black', 'silver']),
  p('redmi-watch-5-lite', 'Redmi Watch 5 Lite', 'Xiaomi', W, 42, ['black', 'gold']),
  p('redmi-watch-6-active', 'Redmi Watch 6 Active', 'Xiaomi', W, 48),
  p('redmi-watch-6-lite', 'Redmi Watch 6 Lite', 'Xiaomi', W, 75, ['black', 'white']),
  p('redmi-watch-6', 'Redmi Watch 6', 'Xiaomi', W, 95, ['black', 'white', 'blue']),

  // ── Fitnes bilaguzuklar ───────────────────────────
  p('huawei-band-11', 'Huawei Band 11', 'Huawei', B, 36),
  p('huawei-band-11-pro', 'Huawei Band 11 Pro', 'Huawei', B, 50),
  p('samsung-galaxy-fit3', 'Samsung Galaxy Fit3', 'Samsung', B, 32, ['black', 'white', 'pink']),
  p('xiaomi-smart-band-11', 'Xiaomi Smart Band 11', 'Xiaomi', B, 55, [['black', 55], ['white', 55], ['pink', 55], ['gold', 58]], { bestseller: true }),
  p('xiaomi-smart-band-10-pro', 'Xiaomi Smart Band 10 Pro', 'Xiaomi', B, 77, ['black', 'silver', 'pink']),
  p('xiaomi-smart-band-10-ceramic', 'Xiaomi Smart Band 10 (Ceramic)', 'Xiaomi', B, 56),
  p('whoop-5-peak', 'WHOOP 5.0 (Peak)', 'WHOOP', B, 245, [], { desc: "Ekransiz fitnes treker: tiklanish, uyqu va yuklamani kuzatadi." }),
  p('whoop-mg-life', 'WHOOP MG (Life)', 'WHOOP', B, 333, [], { desc: "Ekransiz fitnes treker: tiklanish, uyqu, yuklama va yurak salomatligini kuzatadi.", premium: true }),
  p('garmin-cirqa', 'Garmin CIRQA Smart Band', 'Garmin', B, 235, ['black', 'beige'], { desc: 'Ekransiz fitnes bilaguzuk: uyqu, yurak urishi va faollikni kuzatadi.' }),
  p('google-fitbit-air', 'Google Fitbit Air', 'Google', B, 140, ['black', 'blue', 'red']),
  p('amazfit-helio-strap', 'Amazfit Helio Strap', 'Amazfit', B, 145, [], { desc: 'Ekransiz fitnes bilaguzuk: tiklanish, uyqu va mashg\'ulotlarni kuzatadi.' }),

  // ── Smart uzuklar ─────────────────────────────────
  p('oura-ring-4', 'Oura Ring 4', 'Oura', R, 350, [], { premium: true }),
  p('amazfit-helio-ring', 'Amazfit Helio Ring', 'Amazfit', R, 200),

  // ── Zaryadlovchilar ───────────────────────────────
  p('apple-35w-dual-usb-c', 'Apple 35W Dual USB-C Port Compact Power Adapter', 'Apple', C, 55, [], { features: ['2 ta USB-C port'] }),
  p('apple-40w-dynamic', 'Apple 40W Dynamic Power Adapter', 'Apple', C, 45),
  p('samsung-25w-adapter', 'Samsung 25W PD Adapter', 'Samsung', C, 7, ['white', 'black'], { features: ['USB-C', 'Super Fast Charging'] }),
  p('samsung-25w-adapter-uk', 'Samsung 25W PD Adapter (UK plug)', 'Samsung', C, 10, ['white', 'black'], { features: ['USB-C', 'Super Fast Charging'] }),
  p('belkin-boostcharge-20w', 'Belkin BoostCharge 20W USB-C', 'Belkin', C, 8),
  p('belkin-boostcharge-42w-dual', 'Belkin BoostCharge 42W Dual', 'Belkin', C, 28, [], { features: ['2 ta port'] }),
  p('belkin-boostcharge-67w-3port', 'Belkin BoostCharge 67W 3-Port', 'Belkin', C, 30, [], { features: ['3 ta USB-C port', 'PPS'] }),
  p('belkin-boostcharge-pro-2in1-qi2', 'Belkin BoostCharge Pro 2-in-1 Qi2', 'Belkin', C, 65, ['black', 'white'], { desc: DESC.wireless + ' Telefon va quloqchin uchun.' }),
  p('belkin-ultracharge-pro-3in1', 'Belkin UltraCharge Pro 3-in-1 Dock', 'Belkin', C, 119, [], { desc: DESC.wireless + ' Telefon, soat va quloqchin uchun.', features: ['Qi2 25W'] }),

  // ── Powerbanklar ──────────────────────────────────
  p('belkin-boostcharge-10k', 'Belkin BoostCharge 10K', 'Belkin', P, 23, ['black', 'blue', 'pink'], { features: ['10 000 mAh'], bestseller: true }),
  p('belkin-boostcharge-20k', 'Belkin BoostCharge 20K', 'Belkin', P, 36, ['black', 'blue', 'pink'], { features: ['20 000 mAh'] }),
  p('belkin-boostcharge-10k-cable', 'Belkin BoostCharge 10K with Integrated Cable', 'Belkin', P, 36, ['white'], { features: ['10 000 mAh', "O'rnatilgan USB-C kabel"] }),
  p('belkin-boostcharge-magnetic-5k', 'Belkin BoostCharge Magnetic 5K', 'Belkin', P, 39, ['black', 'white'], { features: ['5 000 mAh', 'Magnitli (MagSafe)'] }),
  p('belkin-boostcharge-pro-magnetic-10k', 'Belkin BoostCharge Pro Magnetic 10K (Qi2)', 'Belkin', P, 59, ['white'], { features: ['10 000 mAh', 'Qi2 magnitli simsiz zaryad'] }),
  p('belkin-boostcharge-power-bundle', 'Belkin BoostCharge Power Bundle', 'Belkin', P, 40, [], { desc: "To'plam: powerbank, 25W adapter va kabel." }),
  p('xiaomi-magnetic-power-bank-5000', 'Xiaomi Magnetic Power Bank 5000 mAh', 'Xiaomi', P, 65, ['black', 'white', 'orange'], { features: ['5 000 mAh', 'Magnitli, ingichka korpus'] }),

  // ── Kabellar ──────────────────────────────────────
  p('beats-usb-c-cable', 'Beats USB-C to USB-C Woven Cable 1.5 m', 'Beats', K, 16, ['black', 'blue', 'red', 'silver']),

  // ── Mikrofonlar ───────────────────────────────────
  p('dji-mic-3', 'DJI Mic 3', 'DJI', M, 290, [], { premium: true }),
  p('dji-mic-2', 'DJI Mic 2', 'DJI', M, 250),
  p('dji-mic-mini-2tx-case', 'DJI Mic Mini (2 TX + 1 RX + Charging Case)', 'DJI', M, 115),
  p('dji-mic-mini-2tx', 'DJI Mic Mini (2 TX + 1 RX)', 'DJI', M, 85),
  p('dji-mic-mini-1tx', 'DJI Mic Mini (1 TX + 1 RX)', 'DJI', M, 45),
  p('hollyland-lark-m3', 'Hollyland Lark M3', 'Hollyland', M, 90),

  // ── Gadjetlar ─────────────────────────────────────
  p('dji-osmo-mobile-8p', 'DJI Osmo Mobile 8P', 'DJI', G, 180, [], { desc: DESC.gimbal }),
  p('dji-osmo-mobile-8', 'DJI Osmo Mobile 8', 'DJI', G, 100, [], { desc: DESC.gimbal }),
  p('apple-airtag-2-1', 'Apple AirTag (2nd generation)', 'Apple', G, 35, [], { desc: DESC.tracker }),
  p('apple-airtag-2-4', 'Apple AirTag 4 Pack (2nd generation)', 'Apple', G, 97, [], { desc: DESC.tracker }),
  p('samsung-galaxy-smarttag2-1', 'Samsung Galaxy SmartTag2', 'Samsung', G, 25, [], { desc: DESC.tracker }),
  p('samsung-galaxy-smarttag2-4', 'Samsung Galaxy SmartTag2 (4 Pack)', 'Samsung', G, 75, [], { desc: DESC.tracker }),
  p('apple-magic-mouse', 'Apple Magic Mouse (USB-C)', 'Apple', G, 75, [['white', 75], ['black', 95]], { desc: DESC.mouse }),
  p('plaud-note', 'Plaud Note', 'Plaud', G, 145, ['white', 'silver', 'pink'], { desc: DESC.recorder }),
  p('plaud-note-pro', 'Plaud Note Pro', 'Plaud', G, 170, ['black', 'silver'], { desc: DESC.recorder }),
  p('plaud-notepin-s', 'Plaud NotePin S', 'Plaud', G, 170, [], { desc: DESC.recorder }),
];

const DESC_BY_CATEGORY = {
  [E]: DESC.earbuds,
  [H]: DESC.headphones,
  [S]: DESC.speakers,
  [W]: DESC.watches,
  [B]: DESC.bands,
  [R]: DESC.rings,
  [C]: DESC.chargers,
  [P]: DESC.powerbanks,
  [K]: DESC.cables,
  [M]: DESC.mics,
  [G]: '',
};

export const imagePath = (slug, colorKey) => `/products/${slug}${colorKey ? `-${colorKey}` : ''}.webp`;

/** Prisma uchun yozuvlar. `hasImage(path)` — rasm fayli bormi (yo'q bo'lsa mahsulotning asosiy rasmi ishlatiladi) */
export function toProductRows(hasImage = () => true) {
  return CATALOG.map((item) => {
    const main = imagePath(item.slug);
    const minPrice = Math.min(item.price, ...item.colors.map((c) => c.price ?? item.price));
    const firstOwn = item.colors.length ? imagePath(item.slug, item.colors[0].key) : main;
    const fallback = hasImage(firstOwn) ? firstOwn : main;
    const colors = item.colors.map(({ key, price = item.price }) => {
      const own = imagePath(item.slug, key);
      return {
        name: COLORS[key].name,
        hex: COLORS[key].hex,
        imageUrl: hasImage(own) ? own : fallback,
        ...(price !== minPrice ? { price } : {}),
      };
    });
    return {
      name: item.name,
      brand: item.brand,
      category: item.category,
      price: minPrice,
      colors,
      imageUrl: fallback,
      description: item.desc ?? DESC_BY_CATEGORY[item.category] ?? '',
      features: item.features ?? [],
      warranty: null,
      bestseller: Boolean(item.bestseller),
      premium: Boolean(item.premium),
    };
  });
}
