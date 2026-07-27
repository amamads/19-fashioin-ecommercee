'use client';

import { CaptionSm, H6 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { selectCartFinalPrice, useCartStore } from '@/shared/stores/cart.store';
import { useRouter } from 'next/navigation';

export default function CheckoutPagesFooter({
  route,
  btnLabel,
}: {
  route: string;
  btnLabel: string;
}) {
  const router = useRouter();
  const sumAllPrice = useCartStore(selectCartFinalPrice);

  return (
    <div className="border rounded-lg col-flex p-5 gap-4">
      <span className="flex gap-2 items-center">
        <CaptionSm>مبلغ پرداخت:</CaptionSm>
        <H6>{sumAllPrice.toLocaleString('fa-IR')}</H6>
      </span>
      <Button onClick={() => router.push(route)}>{btnLabel}</Button>
    </div>
  );
}
