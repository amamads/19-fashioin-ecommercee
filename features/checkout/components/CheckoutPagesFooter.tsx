'use client';

import { Button } from '@/shared/components/ui/button';
import { useRouter } from 'next/navigation';

export default function CheckoutPagesFooter({
  route,
  btnLabel,
  type = 'button',
  onClick,
  btnDisabled
}: {
  route?: string;
  btnLabel: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  btnDisabled?:boolean
}) {
  const router = useRouter();

  function handleRoute() {
    if (route) router.push(route);
  }

  return (
    <div className="border rounded-lg col-flex p-5 gap-4">
      <Button disabled={btnDisabled} type={type} onClick={onClick ?? handleRoute}>
        {btnLabel}
      </Button>
    </div>
  );
}
