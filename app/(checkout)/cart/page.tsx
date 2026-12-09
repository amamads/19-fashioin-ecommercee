'use client';

import CheckoutItemsDetails from '@/features/checkout/components/CheckoutItemsDetails';
import CheckoutPagesFooter from '@/features/checkout/components/CheckoutPagesFooter';
import PorchasedProduct from '@/features/checkout/components/PorchasedProduct';
import SharedCheckoutHead from '@/features/checkout/components/SharedCheckoutHead';
import Stepper from '@/features/checkout/components/Stepper';
import paths from '@/shared/paths';
import {
  selectMergedCartItems,
  useCartStore,
} from '@/shared/stores/cart.store';

export default function CartPage() {
  const cartItems = useCartStore(selectMergedCartItems);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <SharedCheckoutHead title="سبد خرید" inCart />
      <Stepper step={1} />
      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
        <PorchasedProduct />
        <div className="space-y-4 lg:sticky lg:top-24">
          <CheckoutItemsDetails />
          <CheckoutPagesFooter
            route={paths.checkout.checkout}
            btnLabel="ادامه‌ی خرید"
            // onClick={submitOrder}
            btnDisabled={cartItems.length === 0}
          />
        </div>
      </div>
    </div>
  );
}
