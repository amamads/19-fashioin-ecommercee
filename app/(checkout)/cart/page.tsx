'use client';

import CartPaymentDetails from '@/features/checkout/components/CartPaymentDetails';
import CheckoutPagesFooter from '@/features/checkout/components/CeckoutPagesFooter';
import PorchasedProduct from '@/features/checkout/components/PorchasedProduct';
import SharedCheckoutHead from '@/features/checkout/components/SharedCheckoutHead';
import Stepper from '@/features/checkout/components/Stepper';
import paths from '@/shared/paths';

export default function CartPage() {
  return (
    <div className="space-y-4">
      <SharedCheckoutHead title="سبد خرید" inCart />
      <Stepper step={1} />
      <PorchasedProduct />
      <CartPaymentDetails />

      <CheckoutPagesFooter
        route={paths.checkout.checkout}
        btnLabel="ثبت سفارش"
      />
    </div>
  );
}
