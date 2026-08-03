import { fetchAddressesByUserId } from '@/db/queries/address.query';
import CheckoutForm from '@/features/checkout/components/CheckoutForm';
import getAuth from '@/shared/services/auth.service';
import paths from '@/shared/paths';
import { redirect } from 'next/navigation';

export default async function CheckoutPage() {
  const { user } = await getAuth();
  if (!user) redirect(paths.checkout.cart);

  const addresses = await fetchAddressesByUserId(user.id);

  return <CheckoutForm addresses={addresses} />;
}