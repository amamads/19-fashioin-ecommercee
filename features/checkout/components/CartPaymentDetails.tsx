import { cn } from '@/lib/utils';
import { BodyXs, CaptionSm, H5 } from '@/shared/components/atoms/Typography';
import { Separator } from '@/shared/components/ui/separator';
import { CartItemWithVariantDetails } from '@/shared/types/db';
import { OctagonAlert } from 'lucide-react';
import CheckoutPagesFooter from './CeckoutPagesFooter';
import paths from '@/shared/paths';

export default function CartPaymentDetails({
  cartItems,
}: {
  cartItems: CartItemWithVariantDetails[];
}) {
  const cartProducts = cartItems.map((ci) => ({
    ...ci.product,
    quantity: ci.quantity,
  }));

  const productsCount = cartProducts.reduce(
    (total, current) => total + current.quantity,
    0,
  );

  const sumPrice = cartProducts.reduce(
    (total, current) => total + current.price * current.quantity,
    0,
  );

  const sumDiscount = cartProducts.reduce(
    (total, current) =>
      current.comparePrice
        ? total + current.comparePrice - current.price
        : total + current.price,
    0,
  );

  const postPrice = 50000;

  const sumAllPrice = sumPrice + postPrice;

  const items = [
    {
      title: 'تعداد',
      value: productsCount,
      suffix: 'عدد',
    },
    {
      title: 'قیمت کالا',
      value: sumPrice,
      suffix: 'تومان',
    },
    {
      title: 'تخفیف',
      value: sumDiscount,
      suffix: 'تومان',
    },
    {
      title: 'هزینه ارسال',
      value: postPrice,
      suffix: 'تومان',
    },
    {
      title:
        'هزینه ارسال در ادامه بر اساس آدرس، زمان و نحوه ارسال انتخابی شما محاسبه و به این مبلغ اضافه خواهد شد.',
      value: 0,
      suffix: 'tip',
    },
    {
      title: 'مبلغ پرداخت',
      value: sumAllPrice,
      suffix: 'تومان',
    },
  ];
  return (
    <>
      <div className="space-y-4">
        <H5>جزئیات پرداخت</H5>
        <Separator />
        <div className="space-y-4">
          {items.map(({ title, value, suffix }, i) =>
            suffix === 'tip' ? (
              <CaptionSm key={i} className="flex gap-1 items-center">
                <OctagonAlert className="text-warning-shade-1" />
                <span className="text-warning-shade-1">{title}</span>
              </CaptionSm>
            ) : (
              <BodyXs
                key={i}
                className={cn(
                  'flex justify-between',
                  title === 'تخفیف' && 'text-primary',
                )}
              >
                <span>{title}</span>
                <span>
                  {value.toLocaleString('fa-IR')} {suffix}
                </span>
              </BodyXs>
            ),
          )}
        </div>
        <Separator />
        <CaptionSm>
          کالاهای موجود در سبد شما رزرو و ثبت نشده اند. برای ثبت سفارش مراحل
          بعدی را تکمیل کنید.
        </CaptionSm>
      </div>

      <CheckoutPagesFooter
        route={paths.checkout.checkout}
        btnLabel="ثبت سفارش"
        num={sumAllPrice}
      />
    </>
  );
}
