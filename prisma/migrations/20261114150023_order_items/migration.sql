/*
  Warnings:

  - You are about to drop the column `comparePrice` on the `order_item` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_order_item" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "orderId" TEXT NOT NULL,
    "variantId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "order_item_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "order" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "order_item_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "ProductVariant" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_order_item" ("createdAt", "id", "orderId", "price", "quantity", "variantId") SELECT "createdAt", "id", "orderId", "price", "quantity", "variantId" FROM "order_item";
DROP TABLE "order_item";
ALTER TABLE "new_order_item" RENAME TO "order_item";
CREATE INDEX "order_item_orderId_idx" ON "order_item"("orderId");
CREATE INDEX "order_item_variantId_idx" ON "order_item"("variantId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
