-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "brand" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "colors" JSONB NOT NULL DEFAULT '[]';

-- CreateIndex
CREATE INDEX "Product_category_brand_idx" ON "Product"("category", "brand");
