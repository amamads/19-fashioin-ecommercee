import { cn } from '@/lib/utils';
import paths from '@/shared/paths';
import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { FaRegCreditCard } from 'react-icons/fa';
import { TbPencilPlus } from 'react-icons/tb';
export default function Stepper({ step }: { step: 1 | 2 | 3 }) {
  return (
    <div className="flex text-neutral-6 items-center gap-2">
      <div>
        <ShoppingBag className={cn('size-5', step >= 1 && 'text-primary')} />
      </div>

      <div
        className={cn(
          'border-b-2 border-dashed flex-1',
          step >= 2 && 'border-primary',
        )}
      />

      <div>
        <TbPencilPlus className={cn('size-5', step >= 2 && 'text-primary')} />
      </div>

      <div
        className={cn(
          'border-b-2 border-dashed flex-1',
          step >= 3 && 'border-primary',
        )}
      />

      <div>
        <FaRegCreditCard
          className={cn('size-5', step >= 3 && 'text-primary')}
        />
      </div>
    </div>
    // <div className="flex text-neutral-6 items-center gap-2">
    //   <Link href={paths.checkout.cart}>
    //     <ShoppingBag className={cn("size-5", step >= 1 && "text-primary")} />
    //   </Link>

    //   <div
    //     className={cn(
    //       "border-b-2 border-dashed flex-1",
    //       step >= 2 && "border-primary",
    //     )}
    //   />

    //   <Link href={paths.checkout.checkout}>
    //     <TbPencilPlus className={cn("size-5", step >= 2 && "text-primary")} />
    //   </Link>

    //   <div
    //     className={cn(
    //       "border-b-2 border-dashed flex-1",
    //       step >= 3 && "border-primary",
    //     )}
    //   />

    //   <Link href={paths.checkout.payment}>
    //     <FaRegCreditCard
    //       className={cn("size-5", step >= 3 && "text-primary")}
    //     />
    //   </Link>
    // </div>
  );
}
