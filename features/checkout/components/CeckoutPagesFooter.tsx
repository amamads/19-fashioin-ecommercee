'use client';

import { CaptionSm, H6 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { selectCartFinalPrice, useCartStore } from '@/shared/stores/cart.store';
import { useRouter } from 'next/navigation';

export default function CheckoutPagesFooter({
  route,
  btnLabel,
  type = 'button',
  onClick,
}: {
  route?: string;
  btnLabel: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
}) {
  const router = useRouter();
  const sumAllPrice = useCartStore(selectCartFinalPrice);

  function handleRoute() {
    if (route) router.push(route);
  }

  return (
    <div className="border rounded-lg col-flex p-5 gap-4">
      <span className="flex gap-2 items-center">
        <CaptionSm>مبلغ پرداخت:</CaptionSm>
        <H6>{sumAllPrice.toLocaleString('fa-IR')}</H6>
      </span>
      <Button type={type} onClick={onClick ?? handleRoute}>
        {btnLabel}
      </Button>
    </div>
  );
}
