import db from '@/db';

export default async function deleteSeeds() {
  console.log('🧹 Cleaning up old data...');

  // ۱. ابتدا جداول وابسته به محصول (تصاویر، تنوع‌ها و ویژگی‌ها) را پاک کنید
  // نکته: اگر نام این مدل‌ها در اسکیمای شما کمی متفاوت است، طبق ساختار خودتان هماهنگ کنید
  await db.productImage.deleteMany().catch(() => {});
  await db.productVariant.deleteMany().catch(() => {});
  await db.productAttribute.deleteMany().catch(() => {});

  // ۲. پاک کردن نظرات و خود محصولات (قبل از دسته‌بندی و ویژگی‌های اصلی)
  await db.review.deleteMany();
  await db.product.deleteMany();

  // ۳. حالا با خیال راحت دسته‌بندی‌ها، رنگ‌ها و ویژگی‌های کلی را حذف کنید
  await db.category.deleteMany();
  await db.color.deleteMany();
  await db.attribute.deleteMany();

  // ۴. حذف اطلاعات مربوط به کاربران و جلسات
  await db.session.deleteMany();
  await db.account.deleteMany();
  await db.user.deleteMany();

  // ۵. حذف سایر جداول مستقل
  await db.banner.deleteMany();
  await db.setting.deleteMany();

  await db.cart.deleteMany();
  await db.cartItem.deleteMany();

  console.log('🧹 Cleaning End');
}
