generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "sqlite"
}

enum Size {
  XS
  S
  M
  L
  XL
  XXL
}

enum Role {
  USER
  ADMIN
}

model User {
  id            String     @id @default(cuid())
  name          String
  email         String     @unique
  emailVerified Boolean    @default(false)
  image         String?
  role          Role       @default(USER)
  sessions      Session[]
  accounts      Account[]
  reviews       Review[]
  cart          Cart?
  addresses     Address[]
  wishlists     Wishlist[]
  createdAt     DateTime   @default(now())
  updatedAt     DateTime   @updatedAt

  @@map("user")
}

model Session {
  id        String   @id @default(cuid())
  token     String   @unique
  expiresAt DateTime
  ipAddress String?
  userAgent String?
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
  @@map("session")
}

model Account {
  id                    String    @id @default(cuid())
  accountId             String
  providerId            String
  userId                String
  user                  User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  accessToken           String?
  refreshToken          String?
  idToken               String?
  accessTokenExpiresAt  DateTime?
  refreshTokenExpiresAt DateTime?
  scope                 String?
  password              String?
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt

  @@index([userId])
  @@map("account")
}

model Verification {
  id         String   @id
  identifier String
  value      String
  expiresAt  DateTime
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  @@index([identifier])
  @@map("verification")
}

model Category {
  id            String          @id @default(cuid())
  name          String
  slug          String          @unique
  order         Int?            @default(0)
  imageUrl      String?
  products      Product[]
  parentId      String?
  badges        CategoryBadge[]
  parent        Category?       @relation("CategoryToSubCategory", fields: [parentId], references: [id], onDelete: Cascade)
  subCategories Category[]      @relation("CategoryToSubCategory")

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model CategoryBadge {
  id    String @id @default(cuid())
  title String

  categoryId String
  category   Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)
}

model Product {
  id               String              @id @default(cuid())
  name             String
  slug             String              @unique
  shortDescription String?
  description      String
  price            Int
  comparePrice     Int?
  stock            Int                 @default(0)
  isPublished      Boolean             @default(false)
  categoryId       String
  category         Category            @relation(fields: [categoryId], references: [id])
  images           ProductImage[]
  features         ProductFeature[]
  variants         ProductVariant[]
  reviews          Review[]
  wishlists        Wishlist[]
  attributes       ProductAttribute[]
  collections      CollectionProduct[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([categoryId])
}

model ProductImage {
  id        String   @id @default(cuid())
  url       String
  alt       String?
  order     Int      @default(0)
  productId String
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@index([productId])
}

model ProductFeature {
  id        String  @id @default(cuid())
  title     String
  value     String
  productId String
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@index([productId])
}

model Color {
  id        String           @id @default(cuid())
  name      String
  hex       String
  variants  ProductVariant[]
  createdAt DateTime         @default(now())
  updatedAt DateTime         @updatedAt

  @@unique([name])
  @@unique([hex])
}

model ProductVariant {
  id        String     @id @default(cuid())
  stock     Int        @default(0)
  size      Size
  productId String
  product   Product    @relation(fields: [productId], references: [id], onDelete: Cascade)
  colorId   String
  color     Color      @relation(fields: [colorId], references: [id])
  cartItems CartItem[]
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt

  @@unique([productId, colorId, size])
  @@index([productId])
  @@index([colorId])
}

model Review {
  id        String   @id @default(cuid())
  rating    Int
  title     String?
  body      String
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  productId String
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([userId, productId])
  @@index([userId])
  @@index([productId])
}

model Cart {
  id        String     @id @default(cuid())
  userId    String?    @unique
  user      User?      @relation(fields: [userId], references: [id], onDelete: Cascade)
  items     CartItem[]
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt

  @@index([userId])
}

model CartItem {
  id        String         @id @default(cuid())
  quantity  Int            @default(1)
  cartId    String
  cart      Cart           @relation(fields: [cartId], references: [id], onDelete: Cascade)
  variantId String
  variant   ProductVariant @relation(fields: [variantId], references: [id])

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([cartId, variantId])
  @@index([cartId])
  @@index([variantId])
}

model Address {
  id         String  @id @default(cuid())
  title      String
  fullName   String
  phone      String
  province   String
  city       String
  address    String
  postalCode String?
  isDefault  Boolean @default(false)
  userId     String
  user       User    @relation(fields: [userId], references: [id], onDelete: Cascade)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
}

model Wishlist {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  productId String
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@unique([userId, productId])
  @@index([userId])
  @@index([productId])
}

model Banner {
  id       String  @id @default(cuid())
  title    String
  subtitle String?
  imageUrl String
  href     String?
  order    Int     @default(0)
  isActive Boolean @default(true)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Collection {
  id          String              @id @default(cuid())
  name        String
  slug        String              @unique
  description String?
  imageUrl    String?
  isActive    Boolean             @default(true)
  products    CollectionProduct[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model CollectionProduct {
  collectionId String
  productId    String
  collection   Collection @relation(fields: [collectionId], references: [id], onDelete: Cascade)
  product      Product    @relation(fields: [productId], references: [id], onDelete: Cascade)
  order        Int        @default(0)

  @@id([collectionId, productId])
  @@index([collectionId])
  @@index([productId])
}

model Attribute {
  id     String           @id @default(cuid())
  name   String
  slug   String           @unique
  values AttributeValue[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model AttributeValue {
  id          String             @id @default(cuid())
  value       String
  attributeId String
  attribute   Attribute          @relation(fields: [attributeId], references: [id], onDelete: Cascade)
  products    ProductAttribute[]
  createdAt   DateTime           @default(now())

  @@unique([attributeId, value])
  @@index([attributeId])
}

model ProductAttribute {
  productId        String
  attributeValueId String
  product          Product        @relation(fields: [productId], references: [id], onDelete: Cascade)
  attributeValue   AttributeValue @relation(fields: [attributeValueId], references: [id], onDelete: Cascade)

  @@id([productId, attributeValueId])
  @@index([productId])
  @@index([attributeValueId])
}

model Setting {
  id              String  @id @default("main")
  siteName        String
  siteDescription String?
  logoUrl         String?
  faviconUrl      String?
  email           String?
  phone           String?
  address         String?
  instagram       String?
  telegram        String?
  whatsapp        String?

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

const attributes = [
  {
    name: "نوع لباس",
    slug: "type",
    values: ["لباس مجلسی", "پیراهن کوتاه", "کت و شلوار", "شومیز", "شلوار"],
  },
  {
    name: "جنس پارچه",
    slug: "material",
    values: ["پنبه", "ساتن", "مخمل", "لینن", "گیپور"],
  },
  {
    name: "فرم بدن",
    slug: "body-shape",
    values: ["ساعت شنی", "گلابی", "سیب", "مستطیل", "مثلث وارونه"],
  },
  {
    name: "طرح لباس",
    slug: "pattern",
    values: ["ساده", "گل‌دار", "راه‌راه", "طرح‌دار", "براق", "مات"],
  },
];

xport const categories = [
  {
    name: "پیراهن کوتاه",
    subCategories: ["مجلسی", "مخمل", "ساده", "گیپور"],
    imageUrl: "./sample.png",
    badges: ["دخترانه", "مناسب مهمنای"],
    order: 1,
  },
  {
    name: "شلوار",
    subCategories: ["کلاسیک", "جین", "مام استایل", "مجلسی"],
    imageUrl: "./sample.png",
    badges: ["استایل روزمره", "رسمی"],
    order: 2,
  },
  {
    name: "کت و جلیقه",
    subCategories: ["جین", "مازراتی", "رسمی"],
    imageUrl: "./sample.png",
    badges: ["کلاسیک", "مینیمال"],
    order: 4,
  },
  {
    name: "تاپ و کراپ",
    subCategories: ["جلو زیپ", "ورزشی", "بند دار", "بدون فنر"],
    imageUrl: "./sample.png",
    badges: ["مجلسی", "روزمره"],
    order: 7,
  },
  {
    name: "سرهمی",
    subCategories: ["جین", "ابر و بادی", "مجلسی"],
    imageUrl: "./sample.png",
    badges: ["روزمره", "کالکشن جدید"],
    order: 3,
  },
  {
    name: "شومیز و بلوز",
    subCategories: ["بافت", "کبریتی", "نخی", "ساحلی"],
    imageUrl: "./sample.png",
    badges: ["تمام فصول", "کژوال"],
    order: 6,
  },
  {
    name: "ترنچ کت و پالتو",
    subCategories: ["کلاه‌دار", "بارانی", "کوتاه", "چرم"],
    imageUrl: "./sample.png",
    badges: ["گرم و سبک", "مدرن"],
    order: 8,
  },
  {
    name: "دامن",
    subCategories: ["راسته", "بلند", "کوتاه"],
    imageUrl: "./sample.png",
    badges: ["تابستانه", "پاییز"],
    order: 5,
  },
].map(({ name, subCategories, badges, order }) => ({
  name,
  badges,
  order,
  slug: faSlugify(name),
  subCategories: subCategories.map((subName) => ({
    name: subName,
    slug: `${faSlugify(name)}-${faSlugify(subName)}`,
  })),
}));

const colors = [
  { name: "سبز یشمی", hex: "#4B5335" },
  { name: "بادمجانی دیره", hex: "#7E1F5A" },
  { name: "طوسی تیره", hex: "#6F6262" },
  { name: "قهوه‌ای توسی روشن", hex: "#A58080" },
  { name: "گلبهی (نارنجی ملایم)", hex: "#F6A68B" },
  { name: "بژ صورتی", hex: "#C6B2A8" },
  { name: "طوسی مایل به صورتی", hex: "#A8969D" },
  { name: "صورتی خامه ای خیلی روشن", hex: "#EBE0DF" },
  { name: "صورتی روشن (چرک)", hex: "#D19C9C" },
  { name: "آبی فیروزه‌ای (مات)", hex: "#6E9CA6" },
  { name: "مرجانی (قرمز ملایم)", hex: "#E86A6A" },
  { name: "یاسی (بنفش ملایم)", hex: "#9A8BAA" },
  { name: "آجری (خردلی تیره)", hex: "#C19277" },
  { name: "نارنجی روشن", hex: "#DD956D" },
  { name: "زرشکی", hex: "#6E0B14" },
  { name: "سالمونی", hex: "#D49078" },
];
