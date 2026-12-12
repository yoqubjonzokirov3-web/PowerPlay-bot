-- AlterEnum
ALTER TYPE "OrderStatus" ADD VALUE 'kelishildi';
ALTER TYPE "OrderStatus" ADD VALUE 'tolandi';
ALTER TYPE "OrderStatus" ADD VALUE 'bekor';

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "agreedDelivery" DECIMAL(10,2),
ADD COLUMN     "agreedSom" INTEGER,
ADD COLUMN     "agreedTotal" DECIMAL(10,2),
ADD COLUMN     "deliveryType" TEXT NOT NULL DEFAULT 'yetkazish',
ADD COLUMN     "lang" TEXT NOT NULL DEFAULT 'uz',
ADD COLUMN     "paidAt" TIMESTAMP(3),
ADD COLUMN     "receiptAt" TIMESTAMP(3),
ADD COLUMN     "receiptFileId" TEXT,
ADD COLUMN     "receiptKind" TEXT,
ALTER COLUMN "paymentMethod" SET DEFAULT '';

-- CreateTable
CREATE TABLE "Setting" (
    "key" TEXT NOT NULL,
    "value" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Setting_pkey" PRIMARY KEY ("key")
);
