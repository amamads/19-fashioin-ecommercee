'use client';

import { CaptionSm, H6 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { useRouter } from 'next/navigation';

export default function CheckoutPagesFooter({
  route,
  btnLabel,
  num = 0,
}: {
  route: string;
  btnLabel: string;
  num?: number;
}) {
  const router = useRouter();
  // const num = 8_260_000;
  return (
    <div className="border rounded-lg col-flex p-5 gap-4">
      <span className="flex gap-2 items-center">
        <CaptionSm>مبلغ پرداخت:</CaptionSm>
        <H6>{num.toLocaleString('fa-IR')}</H6>
      </span>
      <Button onClick={() => router.push(route)}>{btnLabel}</Button>
    </div>
  );
}
