import { fetchOrderById } from '@/db/queries/order.query';
import CartPaymentDetails from '@/features/checkout/components/CartPaymentDetails';
import CheckoutPagesFooter from '@/features/checkout/components/CheckoutPagesFooter';
import SharedCheckoutHead from '@/features/checkout/components/SharedCheckoutHead';
import Stepper from '@/features/checkout/components/Stepper';
import { H1 } from '@/shared/components/atoms/Typography';
import getAuth from '@/shared/services/auth.service';
import paths from '@/shared/paths';
import { redirect } from 'next/navigation';

export default async function PaymentPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { user } = await getAuth();
  if (!user) redirect(paths.auth.index);

  const params = await searchParams;
  const orderId = params.orderId;

  if (!orderId) return <H1>این صفحه وجود ندارد</H1>;

  const order = await fetchOrderById(orderId, user.id);

  if (!order) return <H1>این صفحه وجود ندارد</H1>;

  return (
    <div className="space-y-4">
      <SharedCheckoutHead title="پرداخت" />
      <Stepper step={3} />
      {/* <GiftCard /> */}
      {/* <RadioGroupWidhTitle name='a' title="روش پرداخت" values={radioGroupValues} /> */}

      <CartPaymentDetails order={order} />
      <CheckoutPagesFooter btnLabel="پرداخت" />
    </div>
  );
}
