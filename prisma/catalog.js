// Katalog: @PowerPlay121 Telegram kanalidagi 2026-yilgi postlardan (narxlar — USD, kanaldagi narx + $10).
// Rasmlar: frontend/public/products/<slug>[-<rang>].webp
// `npm run db:sync-catalog` — narx, kategoriya va matnlarni bazaga yozadi (hech narsa o'chirilmaydi).
// `npm run db:reseed` — bazadagi katalogni shu ro'yxat bilan to'liq almashtiradi.

import { INFO } from './info/index.js';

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
  earbuds: 'Simsiz quloqchinlar',
  headphones: 'Katta quloqchinlar',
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

/**
 * p(slug, name, brand, category, price, colors?, extra?)
 * colors: ['black', 'white'] yoki rangga alohida narx: [['black', 300], ['pink', 325]]
 * extra: { bestseller, premium }
 * Tavsif va xususiyatlar — prisma/info/ da (slug bo'yicha).
 */
function p(slug, name, brand, category, price, colors = [], extra = {}) {
  const list = colors.map((c) => (Array.isArray(c) ? { key: c[0], price: c[1] } : { key: c }));
  return { slug, name, brand, category, price, colors: list, ...extra };
}

const { earbuds: E, headphones: H, speakers: S, watches: W, bands: B, rings: R, chargers: C, powerbanks: P, cables: K, mics: M, gadgets: G } = CAT;

export const CATALOG = [
  // ── Simsiz quloqchinlar ──────────────────────────────────
  p('philips-tat1109', 'Philips TAT1109', 'Philips', E, 26, ['white', 'black']),
  p('philips-tat1139', 'Philips TAT1139', 'Philips', E, 26, ['white']),
  p('philips-tat2139', 'Philips TAT2139', 'Philips', E, 33, ['white']),
  p('philips-tat3509', 'Philips TAT3509', 'Philips', E, 50, ['black', 'white']),
  p('philips-tat3559', 'Philips TAT3559', 'Philips', E, 45, ['black']),
  p('philips-tat5000', 'Philips TAT5000', 'Philips', E, 55, ['black']),
  p('sony-wf-1000xm5', 'Sony WF-1000XM5', 'Sony', E, 185, [], { premium: true }),
  p('sony-wf-1000xm6', 'Sony WF-1000XM6', 'Sony', E, 295, [], { premium: true, bestseller: true }),
  p('soundcore-liberty-4', 'Soundcore Liberty 4', 'Soundcore', E, 85, ['black', 'white']),
  p('huawei-freebuds-6i', 'Huawei FreeBuds 6i', 'Huawei', E, 75, ['black', 'white']),
  p('huawei-freebuds-pro-4', 'Huawei FreeBuds Pro 4', 'Huawei', E, 110, ['silver', 'black', 'green']),
  p('huawei-freebuds-pro-5', 'Huawei FreeBuds Pro 5', 'Huawei', E, 140, ['blue', 'white', 'gold', 'black'], { bestseller: true }),
  p('huawei-freeclip-2', 'Huawei FreeClip 2', 'Huawei', E, 130, ['blue', 'black', 'white', 'gold']),
  p('oneplus-buds-3', 'OnePlus Buds 3', 'OnePlus', E, 75, ['blue', 'black']),
  p('oneplus-buds-4', 'OnePlus Buds 4', 'OnePlus', E, 83, ['black', 'green']),
  p('oneplus-buds-pro-3', 'OnePlus Buds Pro 3', 'OnePlus', E, 130, ['silver', 'black', 'blue']),
  p('beats-powerbeats-pro-2', 'Beats Powerbeats Pro 2', 'Beats', E, 215, ['black', 'beige', 'purple', 'orange'], { premium: true }),
  p('shokz-openrun-pro-2', 'Shokz OpenRun Pro 2', 'Shokz', E, 155),
  p('shokz-openrun-pro-2-mini', 'Shokz OpenRun Pro 2 Mini', 'Shokz', E, 155),
  p('shokz-openfit-2-plus', 'Shokz OpenFit 2+', 'Shokz', E, 190),
  p('shokz-openfit-se', 'Shokz OpenFit SE Bundle', 'Shokz', E, 190),
  p('cmf-buds-neo', 'CMF Buds Neo', 'CMF', E, 43, ['black', 'orange', 'blue']),
  p('cmf-buds-pro-2', 'CMF Buds Pro 2', 'CMF', E, 50, ['black', 'blue', 'orange', 'silver']),
  p('cmf-clip-pro', 'CMF Clip Pro', 'CMF', E, 119),
  p('samsung-galaxy-buds-core', 'Samsung Galaxy Buds Core', 'Samsung', E, 46, ['black', 'white']),
  p('samsung-galaxy-buds3-fe', 'Samsung Galaxy Buds3 FE', 'Samsung', E, 80, ['black', 'white']),
  p('samsung-galaxy-buds3-pro', 'Samsung Galaxy Buds3 Pro', 'Samsung', E, 129, ['silver', 'white']),
  p('samsung-galaxy-buds4', 'Samsung Galaxy Buds4', 'Samsung', E, 120, ['black', 'white'], { bestseller: true }),
  p('samsung-galaxy-buds4-pro', 'Samsung Galaxy Buds4 Pro', 'Samsung', E, 152, ['black', 'white']),
  p('noise-master-buds', 'Noise Master Buds', 'Noise', E, 135, ['black', 'white']),

  // ── Katta quloqchinlar ───────────────────────────────────
  p('philips-tah2209', 'Philips TAH2209', 'Philips', H, 36, ['black']),
  p('philips-tah4209', 'Philips TAH4209', 'Philips', H, 36, ['white']),
  p('philips-tah5209', 'Philips TAH5209', 'Philips', H, 39, ['white']),
  p('sony-ult-wear', 'Sony ULT Wear', 'Sony', H, 140, ['black', 'grey', 'white']),
  p('sony-wh-ch520', 'Sony WH-CH520', 'Sony', H, 43, ['black', 'blue', 'white', 'beige', 'yellow', 'pink']),
  p('sony-wh-ch720n', 'Sony WH-CH720N', 'Sony', H, 88, ['black', 'blue', 'white', 'pink']),
  p('sony-wh-1000xm5', 'Sony WH-1000XM5', 'Sony', H, 230, ['black', 'silver', 'blue'], { premium: true }),
  p('sony-wh-1000xm6', 'Sony WH-1000XM6', 'Sony', H, 310, [['blue', 310], ['black', 310], ['silver', 310], ['pink', 335], ['brown', 335]], { premium: true, bestseller: true }),
  p('jbl-tune-530bt', 'JBL Tune 530BT', 'JBL', H, 43, ['black', 'blue', 'white', 'beige']),
  p('jbl-tune-730bt', 'JBL Tune 730BT', 'JBL', H, 65, ['black', 'blue', 'beige']),
  p('jbl-tune-770nc', 'JBL Tune 770NC', 'JBL', H, 68, ['black', 'blue', 'white', 'purple']),
  p('jbl-tune-780nc', 'JBL Tune 780NC', 'JBL', H, 85, ['black', 'blue', 'white']),
  p('jbl-live-770nc', 'JBL Live 770NC', 'JBL', H, 135, ['black', 'blue', 'white', 'beige']),
  p('jbl-live-780nc', 'JBL Live 780NC', 'JBL', H, 165, ['black', 'blue', 'white']),
  p('jbl-project-rock-over-ear', 'Under Armour Project Rock Over-Ear', 'JBL', H, 200),
  p('beats-studio-pro', 'Beats Studio Pro', 'Beats', H, 210, ['black', 'beige', 'blue', 'brown'], { premium: true }),
  p('marshall-major-v', 'Marshall Major V', 'Marshall', H, 88, ['black', 'brown', 'beige']),
  p('cmf-headphone-pro', 'CMF Headphone Pro', 'CMF', H, 89, ['black', 'mint', 'white']),
  p('redmi-headphones-neo', 'Redmi Headphones Neo', 'Xiaomi', H, 50, ['black', 'white']),

  // ── Kolonkalar ────────────────────────────────────
  p('jbl-go-5', 'JBL Go 5', 'JBL', S, 58, ['black', 'blue', 'red', 'white', 'purple', 'army']),
  p('jbl-clip-5', 'JBL Clip 5', 'JBL', S, 58, ['red', 'black', 'blue', 'white', 'army', 'purple', 'pink']),
  p('jbl-grip', 'JBL Grip', 'JBL', S, 75, ['red', 'blue', 'white', 'purple', 'army', 'pink', 'black']),
  p('jbl-flip-7', 'JBL Flip 7', 'JBL', S, 99, ['black', 'blue', 'red', 'purple', 'pink', 'white', 'army'], { bestseller: true }),
  p('jbl-charge-6', 'JBL Charge 6', 'JBL', S, 138, ['black', 'blue', 'red', 'purple', 'white', 'beige'], { bestseller: true }),
  p('beats-pill', 'Beats Pill', 'Beats', S, 150),
  p('harman-kardon-onyx-studio-9', 'Harman Kardon Onyx Studio 9', 'Harman Kardon', S, 200),
  p('harman-kardon-go-play-3', 'Harman Kardon Go + Play 3', 'Harman Kardon', S, 320, [], { premium: true }),

  // ── Smart soatlar ─────────────────────────────────
  p('huawei-watch-fit-4', 'Huawei Watch Fit 4', 'Huawei', W, 95, ['silver', 'black', 'purple', 'gold']),
  p('huawei-watch-fit-5', 'Huawei Watch Fit 5', 'Huawei', W, 143, ['black', 'green', 'silver', 'pink', 'purple']),
  p('huawei-watch-fit-5-pro', 'Huawei Watch Fit 5 Pro', 'Huawei', W, 165, ['black', 'orange']),
  p('huawei-watch-gt-cyber', 'Huawei Watch GT Cyber', 'Huawei', W, 110),
  p('huawei-watch-gt-5-pro-42', 'Huawei Watch GT 5 Pro 42 mm (Ceramic)', 'Huawei', W, 210),
  p('huawei-watch-gt-6-41', 'Huawei Watch GT 6 41 mm', 'Huawei', W, 170, [['white', 170], ['purple', 175], ['gold', 205]], { bestseller: true }),
  p('huawei-watch-gt-6-46', 'Huawei Watch GT 6 46 mm', 'Huawei', W, 155, [['black', 155], ['brown', 160], ['green', 160]], { bestseller: true }),
  p('huawei-watch-gt-6-pro', 'Huawei Watch GT 6 Pro', 'Huawei', W, 235, [['black', 235], ['brown', 235], ['titanium', 295]]),
  p('huawei-watch-gt-7-41', 'Huawei Watch GT 7 41 mm', 'Huawei', W, 175, [['blue', 175], ['pink', 175], ['gold', 175], ['white', 185]]),
  p('huawei-watch-gt-7-46', 'Huawei Watch GT 7 46 mm', 'Huawei', W, 180, ['black', 'blue', 'yellow']),
  p('huawei-watch-gt-7-pro', 'Huawei Watch GT 7 Pro 46 mm', 'Huawei', W, 215, [['yellow', 215], ['green', 215], ['black', 240]]),
  p('huawei-watch-4-pro', 'Huawei Watch 4 Pro', 'Huawei', W, 410, ['black'], { premium: true }),
  p('huawei-watch-5', 'Huawei Watch 5 46 mm', 'Huawei', W, 280, [['black', 280], ['purple', 280], ['brown', 280], ['titanium', 368]], { premium: true }),
  p('huawei-watch-d2', 'Huawei Watch D2', 'Huawei', W, 247, [['black', 247], ['blue', 260]]),
  p('huawei-watch-d3', 'Huawei Watch D3', 'Huawei', W, 330, ['black', 'white', 'gold']),
  p('huawei-watch-ultimate-green', 'Huawei Watch Ultimate (Green)', 'Huawei', W, 480, ['green'], { premium: true }),
  p('huawei-watch-ultimate-2', 'Huawei Watch Ultimate 2', 'Huawei', W, 660, [['black', 660], ['blue', 760]], { premium: true }),
  p('huawei-watchbuds-2', 'Huawei WatchBuds 2', 'Huawei', W, 510, ['black', 'brown'], { premium: true }),
  p('samsung-galaxy-watch8-40', 'Samsung Galaxy Watch8 40 mm', 'Samsung', W, 190, [['black', 190], ['white', 195]]),
  p('samsung-galaxy-watch8-44', 'Samsung Galaxy Watch8 44 mm', 'Samsung', W, 195, [['black', 200], ['white', 195]]),
  p('samsung-galaxy-watch8-classic', 'Samsung Galaxy Watch8 Classic 46 mm', 'Samsung', W, 235, [['black', 255], ['white', 235]]),
  p('samsung-galaxy-watch9-40', 'Samsung Galaxy Watch9 40 mm', 'Samsung', W, 270, [['black', 270], ['white', 275]]),
  p('samsung-galaxy-watch9-44', 'Samsung Galaxy Watch9 44 mm', 'Samsung', W, 280, [['black', 280], ['silver', 285]], { bestseller: true }),
  p('samsung-galaxy-watch-ultra', 'Samsung Galaxy Watch Ultra', 'Samsung', W, 320, [['orange', 320], ['blue', 320], ['white', 320], ['silver', 330]], { premium: true }),
  p('samsung-galaxy-watch-ultra-2', 'Samsung Galaxy Watch Ultra 2', 'Samsung', W, 420, [['silver', 420], ['black', 425]], { premium: true }),
  p('amazfit-balance', 'Amazfit Balance', 'Amazfit', W, 150, ['black', 'grey']),
  p('amazfit-balance-2', 'Amazfit Balance 2', 'Amazfit', W, 280),
  p('amazfit-balance-3', 'Amazfit Balance 3', 'Amazfit', W, 338),
  p('amazfit-active-max', 'Amazfit Active Max', 'Amazfit', W, 160),
  p('amazfit-active-3-premium', 'Amazfit Active 3 Premium', 'Amazfit', W, 175, ['black', 'gold', 'white']),
  p('amazfit-t-rex-3', 'Amazfit T-Rex 3', 'Amazfit', W, 235, ['black', 'silver', 'orange']),
  p('amazfit-t-rex-3-pro', 'Amazfit T-Rex 3 Pro', 'Amazfit', W, 380),
  p('amazfit-t-rex-ultra-2', 'Amazfit T-Rex Ultra 2', 'Amazfit', W, 485, [], { premium: true }),
  p('amazfit-t-rex-dual-solar', 'Amazfit T-Rex Dual Solar', 'Amazfit', W, 600, [], { premium: true }),
  p('amazfit-cheetah-2-pro', 'Amazfit Cheetah 2 Pro', 'Amazfit', W, 410, [], { premium: true }),
  p('amazfit-cheetah-2-ultra', 'Amazfit Cheetah 2 Ultra', 'Amazfit', W, 520, [], { premium: true }),
  p('zepp-e-42', 'Zepp E 42 mm', 'Zepp', W, 160),
  p('cmf-watch-pro-2', 'CMF Watch Pro 2', 'CMF', W, 60, ['black', 'silver', 'blue', 'orange']),
  p('cmf-watch-3-pro', 'CMF Watch 3 Pro', 'CMF', W, 78, ['black', 'silver', 'orange']),
  p('redmi-watch-5-active', 'Redmi Watch 5 Active', 'Xiaomi', W, 39, ['black', 'silver']),
  p('redmi-watch-5-lite', 'Redmi Watch 5 Lite', 'Xiaomi', W, 52, ['black', 'gold']),
  p('redmi-watch-6-active', 'Redmi Watch 6 Active', 'Xiaomi', W, 58),
  p('redmi-watch-6-lite', 'Redmi Watch 6 Lite', 'Xiaomi', W, 85, ['black', 'white']),
  p('redmi-watch-6', 'Redmi Watch 6', 'Xiaomi', W, 105, ['black', 'white', 'blue']),

  // ── Fitnes bilaguzuklar ───────────────────────────
  p('huawei-band-11', 'Huawei Band 11', 'Huawei', B, 46),
  p('huawei-band-11-pro', 'Huawei Band 11 Pro', 'Huawei', B, 60),
  p('samsung-galaxy-fit3', 'Samsung Galaxy Fit3', 'Samsung', B, 42, ['black', 'white', 'pink']),
  p('xiaomi-smart-band-11', 'Xiaomi Smart Band 11', 'Xiaomi', B, 65, [['black', 65], ['white', 65], ['pink', 65], ['gold', 68]], { bestseller: true }),
  p('xiaomi-smart-band-10-pro', 'Xiaomi Smart Band 10 Pro', 'Xiaomi', B, 87, ['black', 'silver', 'pink']),
  p('xiaomi-smart-band-10-ceramic', 'Xiaomi Smart Band 10 (Ceramic)', 'Xiaomi', B, 66),
  p('whoop-5-peak', 'WHOOP 5.0 (Peak)', 'WHOOP', B, 255),
  p('whoop-mg-life', 'WHOOP MG (Life)', 'WHOOP', B, 343, [], { premium: true }),
  p('garmin-cirqa', 'Garmin CIRQA Smart Band', 'Garmin', B, 245, ['black', 'beige']),
  p('google-fitbit-air', 'Google Fitbit Air', 'Google', B, 150, ['black', 'blue', 'red']),
  p('amazfit-helio-strap', 'Amazfit Helio Strap', 'Amazfit', B, 155),

  // ── Smart uzuklar ─────────────────────────────────
  p('oura-ring-4', 'Oura Ring 4', 'Oura', R, 360, [], { premium: true }),
  p('amazfit-helio-ring', 'Amazfit Helio Ring', 'Amazfit', R, 210),

  // ── Zaryadlovchilar ───────────────────────────────
  p('apple-35w-dual-usb-c', 'Apple 35W Dual USB-C Port Compact Power Adapter', 'Apple', C, 65),
  p('apple-40w-dynamic', 'Apple 40W Dynamic Power Adapter', 'Apple', C, 55),
  p('samsung-25w-adapter', 'Samsung 25W PD Adapter', 'Samsung', C, 17, ['white', 'black']),
  p('samsung-25w-adapter-uk', 'Samsung 25W PD Adapter (UK plug)', 'Samsung', C, 20, ['white', 'black']),
  p('belkin-boostcharge-20w', 'Belkin BoostCharge 20W USB-C', 'Belkin', C, 18),
  p('belkin-boostcharge-42w-dual', 'Belkin BoostCharge 42W Dual', 'Belkin', C, 38),
  p('belkin-boostcharge-67w-3port', 'Belkin BoostCharge 67W 3-Port', 'Belkin', C, 40),
  p('belkin-boostcharge-pro-2in1-qi2', 'Belkin BoostCharge Pro 2-in-1 Qi2', 'Belkin', C, 75, ['black', 'white']),
  p('belkin-ultracharge-pro-3in1', 'Belkin UltraCharge Pro 3-in-1 Dock', 'Belkin', C, 129),

  // ── Powerbanklar ──────────────────────────────────
  p('belkin-boostcharge-10k', 'Belkin BoostCharge 10K', 'Belkin', P, 33, ['black', 'blue', 'pink'], { bestseller: true }),
  p('belkin-boostcharge-20k', 'Belkin BoostCharge 20K', 'Belkin', P, 46, ['black', 'blue', 'pink']),
  p('belkin-boostcharge-10k-cable', 'Belkin BoostCharge 10K with Integrated Cable', 'Belkin', P, 46, ['white']),
  p('belkin-boostcharge-magnetic-5k', 'Belkin BoostCharge Magnetic 5K', 'Belkin', P, 49, ['black', 'white']),
  p('belkin-boostcharge-pro-magnetic-10k', 'Belkin BoostCharge Pro Magnetic 10K (Qi2)', 'Belkin', P, 69, ['white']),
  p('belkin-boostcharge-power-bundle', 'Belkin BoostCharge Power Bundle', 'Belkin', P, 50),
  p('xiaomi-magnetic-power-bank-5000', 'Xiaomi Magnetic Power Bank 5000 mAh', 'Xiaomi', P, 75, ['black', 'white', 'orange']),

  // ── Kabellar ──────────────────────────────────────
  p('beats-usb-c-cable', 'Beats USB-C to USB-C Woven Cable 1.5 m', 'Beats', K, 26, ['black', 'blue', 'red', 'silver']),

  // ── Mikrofonlar ───────────────────────────────────
  p('dji-mic-3', 'DJI Mic 3', 'DJI', M, 300, [], { premium: true }),
  p('dji-mic-2', 'DJI Mic 2', 'DJI', M, 260),
  p('dji-mic-mini-2tx-case', 'DJI Mic Mini (2 TX + 1 RX + Charging Case)', 'DJI', M, 125),
  p('dji-mic-mini-2tx', 'DJI Mic Mini (2 TX + 1 RX)', 'DJI', M, 95),
  p('dji-mic-mini-1tx', 'DJI Mic Mini (1 TX + 1 RX)', 'DJI', M, 55),
  p('hollyland-lark-m3', 'Hollyland Lark M3', 'Hollyland', M, 100),

  // ── Gadjetlar ─────────────────────────────────────
  p('dji-osmo-mobile-8p', 'DJI Osmo Mobile 8P', 'DJI', G, 190),
  p('dji-osmo-mobile-8', 'DJI Osmo Mobile 8', 'DJI', G, 110),
  p('apple-airtag-2-1', 'Apple AirTag (2nd generation)', 'Apple', G, 45),
  p('apple-airtag-2-4', 'Apple AirTag 4 Pack (2nd generation)', 'Apple', G, 107),
  p('samsung-galaxy-smarttag2-1', 'Samsung Galaxy SmartTag2', 'Samsung', G, 35),
  p('samsung-galaxy-smarttag2-4', 'Samsung Galaxy SmartTag2 (4 Pack)', 'Samsung', G, 85),
  p('apple-magic-mouse', 'Apple Magic Mouse (USB-C)', 'Apple', G, 85, [['white', 85], ['black', 105]]),
  p('plaud-note', 'Plaud Note', 'Plaud', G, 155, ['white', 'silver', 'pink']),
  p('plaud-note-pro', 'Plaud Note Pro', 'Plaud', G, 180, ['black', 'silver']),
  p('plaud-notepin-s', 'Plaud NotePin S', 'Plaud', G, 180),
];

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
      description: INFO[item.slug]?.uz ?? '',
      features: (INFO[item.slug]?.features ?? []).map(([uz]) => uz),
      warranty: null,
      bestseller: Boolean(item.bestseller),
      premium: Boolean(item.premium),
    };
  });
}
