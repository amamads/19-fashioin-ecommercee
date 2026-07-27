import { fetchAddressesByUserId } from '@/db/queries/address.query';
import AddressesList from '@/features/checkout/components/AddressesList';
import CartPaymentDetails from '@/features/checkout/components/CartPaymentDetails';
import CheckoutPagesFooter from '@/features/checkout/components/CeckoutPagesFooter';
import DeliveryTime from '@/features/checkout/components/DeliveryTime';
import OrderNote from '@/features/checkout/components/OrderNote';
import RadioGroupWidhTitle from '@/features/checkout/components/RadioGroupWidhTitle';
import SharedCheckoutHead from '@/features/checkout/components/SharedCheckoutHead';
import Stepper from '@/features/checkout/components/Stepper';
import paths from '@/shared/paths';
import getAuth from '@/shared/services/auth.service';
import { redirect } from 'next/navigation';

export default async function CheckoutPage() {
  const { user } = await getAuth();
  if (!user) redirect(paths.checkout.cart);

  const addresses = await fetchAddressesByUserId(user.id);
  // const addresses = await fetchAddressesByUserId('asd');
  const orederMethodItems = [
    {
      value: 'coureir',
      label: 'ارسال توسط پیک',
    },
    {
      value: 'in-person',
      label: 'تحویل حضوری',
    },
  ];
  return (
    <div className="space-y-8">
      <SharedCheckoutHead title="تکمیل اطلاعات" />
      <Stepper step={2} />
      <RadioGroupWidhTitle title="روش تحویل سفارش" values={orederMethodItems} />
      <AddressesList addresses={addresses} />
      <DeliveryTime />
      <OrderNote />
      <CartPaymentDetails />
      <CheckoutPagesFooter
        route={paths.checkout.payment}
        btnLabel="تایید و ادامه"
      />
    </div>
  );
}
