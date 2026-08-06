/*
  Warnings:

  - You are about to drop the column `deliveryDate` on the `order` table. All the data in the column will be lost.
  - You are about to drop the column `deliveryTimeSlot` on the `order` table. All the data in the column will be lost.
  - You are about to drop the column `note` on the `order` table. All the data in the column will be lost.
  - You are about to drop the column `shippingAddress` on the `order` table. All the data in the column will be lost.
  - You are about to drop the column `shippingCity` on the `order` table. All the data in the column will be lost.
  - You are about to drop the column `shippingFullName` on the `order` table. All the data in the column will be lost.
  - You are about to drop the column `shippingPhone` on the `order` table. All the data in the column will be lost.
  - You are about to drop the column `shippingPostalCode` on the `order` table. All the data in the column will be lost.
  - You are about to drop the column `shippingProvince` on the `order` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_order" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "deliveryMethod" TEXT NOT NULL DEFAULT 'COURIER',
    "addressId" TEXT,
    "subtotal" INTEGER NOT NULL,
    "discount" INTEGER NOT NULL DEFAULT 0,
    "shippingCost" INTEGER NOT NULL DEFAULT 0,
    "total" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING_PAYMENT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "order_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_order" ("addressId", "createdAt", "deliveryMethod", "discount", "id", "shippingCost", "status", "subtotal", "total", "updatedAt", "userId") SELECT "addressId", "createdAt", "deliveryMethod", "discount", "id", "shippingCost", "status", "subtotal", "total", "updatedAt", "userId" FROM "order";
DROP TABLE "order";
ALTER TABLE "new_order" RENAME TO "order";
CREATE INDEX "order_userId_idx" ON "order"("userId");
CREATE INDEX "order_addressId_idx" ON "order"("addressId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
