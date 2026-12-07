import { pathToFileURL } from 'node:url';
import { PrismaClient } from '@prisma/client';

const img = (id) => `https://images.unsplash.com/photo-${id}?w=900&q=80&auto=format&fit=crop`;

export const seedProductsData = [
  {
    name: 'Simsiz quloqchin',
    imageUrl: img('1783890848515-c0dc28b25ef2'),
    description:
      "Faol shovqinni bostirish (ANC) va kristall toza ovozli zamonaviy TWS quloqchin. Bir martalik quvvatda 6 soat, g'ilof bilan 30 soatgacha ishlaydi.",
    features: [
      'Faol shovqinni bostirish (ANC)',
      'Bluetooth 5.3 — kechikishsiz ulanish',
      "30 soatgacha ishlash (g'ilof bilan)",
      'IPX5 — ter va suvdan himoya',
      'Sensorli boshqaruv',
    ],
    price: 29,
    category: 'Audio',
    bestseller: true,
    premium: true,
  },
  {
    name: 'USB-C tez zaryadlagich',
    imageUrl: img('1583863788434-e58a36330cf0'),
    description:
      "20W Power Delivery texnologiyasi bilan telefoningizni 30 daqiqada 50% gacha quvvatlaydi. Ixcham, qizib ketishdan himoyalangan.",
    features: [
      '20W Power Delivery (PD 3.0)',
      '30 daqiqada 50% gacha zaryad',
      'iPhone, Samsung, Xiaomi bilan mos',
      'Qizib ketish va qisqa tutashuvdan himoya',
      'Ixcham va yengil korpus',
    ],
    price: 12,
    category: 'Zaryadlash',
    bestseller: true,
    premium: false,
  },
  {
    name: 'MagSafe powerbank',
    imageUrl: img('1615526674998-2ea0930bfe24'),
    description:
      "Telefon orqasiga magnit bilan yopishadigan 5000 mAh simsiz powerbank. Sim kerak emas — shunchaki yopishtiring va zaryadlang.",
    features: [
      "5000 mAh sig'im",
      'MagSafe magnit bilan mahkam ushlaydi',
      '15W simsiz zaryad',
      'USB-C orqali 20W simli zaryad',
      'Ingichka — atigi 12 mm',
    ],
    price: 35,
    category: 'Powerbank',
    bestseller: false,
    premium: true,
  },
  {
    name: "Himoya g'ilof",
    imageUrl: img('1605000977407-2771f2f8e908'),
    description:
      "Shaffof, sarg'aymaydigan MagSafe g'ilof. Zarbaga chidamli burchaklar va kamera atrofidagi bortik telefoningizni har kuni asraydi.",
    features: [
      "Sarg'aymaydigan shaffof material",
      "MagSafe bilan to'liq mos",
      '1.5 m balandlikdan tushishga chidamli',
      'Kamera va ekran chetlari himoyalangan',
      'Barmoq izi qolmaydigan qoplama',
    ],
    price: 9,
    category: "G'iloflar",
    bestseller: false,
    premium: false,
  },
];

// reset: true — katalogdagi barcha mahsulotlarni o'chirib, ro'yxatni qaytadan yozadi
// (eski buyurtmalar o'zgarmaydi: ularda mahsulot nomi va narxi saqlangan)
export async function seedProducts(prisma, { reset = false } = {}) {
  if (reset) {
    return prisma.$transaction(async (tx) => {
      await tx.product.deleteMany();
      const { count } = await tx.product.createMany({ data: seedProductsData });
      return count;
    });
  }
  const count = await prisma.product.count();
  if (count > 0) return 0;
  const { count: created } = await prisma.product.createMany({ data: seedProductsData });
  return created;
}

const isDirectRun = import.meta.url === pathToFileURL(process.argv[1] ?? '').href;

if (isDirectRun) {
  const prisma = new PrismaClient();
  const reset = process.argv.includes('--reset');
  try {
    const created = await seedProducts(prisma, { reset });
    console.log(created ? `✅ ${created} ta aksessuar qo'shildi` : "ℹ️  Mahsulotlar allaqachon mavjud — seed o'tkazib yuborildi");
  } catch (err) {
    console.error('❌ Seed xatosi:', err);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}
