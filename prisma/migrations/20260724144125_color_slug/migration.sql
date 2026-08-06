/*
  Warnings:

  - Added the required column `slug` to the `Color` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Color" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "hex" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Color" ("createdAt", "hex", "id", "name", "updatedAt") SELECT "createdAt", "hex", "id", "name", "updatedAt" FROM "Color";
DROP TABLE "Color";
ALTER TABLE "new_Color" RENAME TO "Color";
CREATE UNIQUE INDEX "Color_name_key" ON "Color"("name");
CREATE UNIQUE INDEX "Color_hex_key" ON "Color"("hex");
CREATE UNIQUE INDEX "Color_slug_key" ON "Color"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
