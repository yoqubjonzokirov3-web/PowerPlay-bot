# PowerPlay — aksessuarlar do'koni

Telegram Bot + Node.js API (**Render**) va Next.js Mini App + Admin Panel (**Vercel**).

```text
PowerPlay/
├── src/                          # Backend (Express + grammY + Prisma) → Render
│   ├── config/default.js         # sozlamalar (.env, do'kon ma'lumotlari, to'lov turlari, yetkazib berish narxi)
│   ├── core/bot.js               # bot: polling / webhook / off, Mini App menyu tugmasi
│   ├── controllers/  models/  routes/  middlewares/
│   └── index.js                  # CORS (WEBAPP_URL + CORS_ORIGINS), /api/*
├── prisma/                       # schema.prisma, migrations/, seed.js
├── frontend/                     # Next.js (App Router) → Vercel
│   ├── public/images/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx        # Inter shrift, Telegram SDK
│   │   │   ├── page.tsx          # Mini App (/)
│   │   │   └── admin/            # Admin Panel (/admin, /admin/products)
│   │   ├── components/
│   │   │   ├── ui/               # Switch, Modal, Toast, ConfirmDialog...
│   │   │   ├── features/         # onboarding, home, catalog, product, cart, profile, stories, shop, admin
│   │   │   └── layout/           # Header, BottomNavigation, AppShell, Splash
│   │   ├── hooks/                # useTelegram.ts, useCart.ts
│   │   ├── lib/                  # api.ts, utils.ts, types.ts
│   │   ├── providers/            # TelegramProvider.tsx
│   │   ├── store/                # cartStore.ts (Zustand), shopStore.ts, uiStore.ts
│   │   └── styles/globals.css    # Tailwind v4
│   ├── .env.local                # NEXT_PUBLIC_API_URL
│   └── next.config.mjs
├── .env                          # backend sirlari (gitga kirmaydi)
└── package.json
```

> **Baza:** PowerPlay uchun alohida Neon bazasi. `DATABASE_URL` — pooled (host'da `-pooler`), `DIRECT_URL` — xuddi shu, `-pooler`siz (migratsiyalar uchun).

---

## Lokal ishga tushirish

```powershell
npm run setup
```

```powershell
npx prisma migrate deploy
```

```powershell
npm run dev
```

| Qism        | Manzil                        |
| ----------- | ----------------------------- |
| API         | http://localhost:5000/api     |
| Mini App    | http://localhost:3000         |
| Admin Panel | http://localhost:3000/admin   |

- Admin login va parol — backend `.env`: `ADMIN_USERNAME` / `ADMIN_PASSWORD`.
- Botda `/admin` — admin panel tugmasi, faqat admin Telegram ID'lari uchun. Ro'yxat `src/config/default.js` da (`admin.telegramIds`); `ADMIN_TELEGRAM_IDS` (vergul bilan) berilsa, o'sha ishlatiladi.
- Mini App'ni brauzerda Telegram'siz sinash: `DEV_AUTH=true` — test foydalanuvchi nomidan (faqat localhost so'rovlarida).
- Prod bot ishga tushgandan keyin lokal `.env` da `BOT_MODE=off` qiling — aks holda lokal polling prod webhook'ni o'chiradi.

## Deploy

### Backend → Render (Web Service)

| Sozlama        | Qiymat                                        |
| -------------- | --------------------------------------------- |
| Root directory | (bo'sh — repo ildizi)                         |
| Build command  | `npm ci && npx prisma migrate deploy`         |
| Start command  | `npm start`                                   |
| Health check   | `/api/health`                                 |
| Region         | Ohio (Neon `us-east-2` ga yaqin)              |

Environment: `NODE_ENV=production`, `DATABASE_URL`, `DIRECT_URL`, `BOT_TOKEN`, `BOT_MODE=webhook`, `BOT_WEBHOOK_SECRET`, `WEBAPP_URL` (Vercel manzili), `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `JWT_SECRET`, `ADMIN_TELEGRAM_IDS`. Webhook manzili `RENDER_EXTERNAL_URL` dan avtomatik olinadi.

> Bepul rejada server 15 daqiqa jim tursa uxlaydi; Telegram xabari yoki birinchi so'rov uni ~30–50 soniyada uyg'otadi.

### Frontend → Vercel

- GitHub'ga ulangan: `main` ga push qilinsa avtomatik deploy bo'ladi (faqat `frontend/` o'zgarganda)
- Root directory: `frontend`
- Environment: `NEXT_PUBLIC_API_URL=https://<render-servis>.onrender.com`

Deploy'dan keyin Render'da `WEBAPP_URL` ni Vercel manziliga qo'ying — bot **"🛍 Do'kon"** menyu tugmasini o'zi o'rnatadi.

## Buyurtma oqimi

1. Mijoz Mini App'da savatchani to'ldiradi → telefon, manzil/lokatsiya va to'lov usulini tanlaydi → **Buyurtmani tasdiqlash**.
2. Backend Telegram `initData` imzosini tekshiradi, narxlarni (USD) bazadan qayta hisoblaydi va buyurtmani saqlaydi.
3. Mini App yopiladi, bot mijozga yozadi: *"Buyurtmangiz muvaffaqiyatli qabul qilindi! Menejerimiz tez orada bog'lanadi 🎧"*
4. Buyurtma Admin Panelda (har 5 soniyada yangilanadi) ko'rinadi; admin holatni `kutilmoqda` → `yetkazildi` ga o'zgartiradi.

## Foydali buyruqlar

| Buyruq               | Vazifasi                                     |
| -------------------- | -------------------------------------------- |
| `npm run db:studio`  | Prisma Studio — bazani brauzerda ko'rish     |
| `npm run db:migrate` | sxema o'zgarsa — yangi migratsiya            |
| `npm run db:reseed`  | katalogni `prisma/seed.js` dagi ro'yxat bilan to'liq almashtirish |
| `npm run build:web`  | Next.js frontend'ni build qilish             |

## Sozlash

- **Narxlar** — faqat bitta narx, AQSh dollarida (`$`), chegirma yo'q. Bazada `Decimal(10,2)`.
- **Do'kon manzili, telefonlar, to'lov turlari, yetkazib berish narxi (kamida $5)**: `src/config/default.js`
- **Logotiplar**: do'kon logosi — `frontend/public/images/logo.png`; to'lov logolari — `frontend/public/images/payments/click.png`, `payme.png`, `paynet.png`
- **Kafolat** — har bir mahsulotga alohida (Admin → Mahsulotlar → "Kafolat", masalan `12 oy`). Bo'sh qolsa, Mini App'da ko'rsatilmaydi.
- **Story'lar**: `frontend/src/components/features/stories/data.ts` (o'zbek va rus tilida).
- **Tillar**: Mini App matnlari — `frontend/src/lib/i18n.ts` (uz / ru).
- **Rasmlar**: Unsplash (bepul litsenziya). Admin Paneldan istalgan rasm URL'ini qo'yish mumkin.
