'use client';

import { Address } from '@/generated/prisma/client';
import { createOrderAction } from '@/actions/order.action';
import {
  orderFromDefaultValues,
  orderSchema,
  OrderSchemaType,
} from '@/shared/schemas/order.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import {
  selectCartPostPrice,
  selectClearStoreCart,
  selectMergedCartItems,
  useCartStore,
} from '@/shared/stores/cart.store';
import AddressesList from './AddressesList';
import CartPaymentDetails from './CartPaymentDetails';
import CheckoutPagesFooter from './CeckoutPagesFooter';
import DeliveryTime from './DeliveryTime';
import OrderNote from './OrderNote';
import RadioGroupWidhTitle from './RadioGroupWidhTitle';
import SharedCheckoutHead from './SharedCheckoutHead';
import Stepper from './Stepper';
import paths from '@/shared/paths';

const orederMethodItems = [
  {
    value: 'COURIER',
    label: 'ارسال توسط پیک',
  },
  {
    value: 'IN_PERSON',
    label: 'تحویل حضوری',
  },
];

export default function CheckoutForm({ addresses }: { addresses: Address[] }) {
  const router = useRouter();

  const methods = useForm<OrderSchemaType>({
    resolver: zodResolver(orderSchema),
    defaultValues: orderFromDefaultValues,
  });

  const cartItems = useCartStore(selectMergedCartItems);
  const postPrice = useCartStore(selectCartPostPrice);
  const clearCart = useCartStore(selectClearStoreCart);

  const onSubmit = async (data: OrderSchemaType) => {
    const items = cartItems.map((item) => ({
      variantId: item.id,
      quantity: item.quantity,
      price: item.product.price,
    }));

    const result = await createOrderAction(data, items, postPrice);
    const hasErrors = Object.keys(result.errors ?? {}).length > 0;

    if (hasErrors) {
      if (result.errors?._form) {
        methods.setError('root', { message: result.errors._form[0] });
      }

      for (const [key, messages] of Object.entries(result.errors ?? {})) {
        if (messages && messages.length > 0) {
          methods.setError(key as keyof OrderSchemaType, {
            message: messages[0],
          });
        }
      }
      return;
    }

    // clearCart();
    router.push(paths.checkout.payment);
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit, (c) => console.log(c))}
        className="space-y-8"
      >
        <SharedCheckoutHead title="تکمیل اطلاعات" />
        <Stepper step={2} />
        <Controller
          name="deliveryMethod"
          control={methods.control}
          render={({ field }) => (
            <RadioGroupWidhTitle
              title="روش تحویل سفارش"
              values={orederMethodItems}
              {...field}
            />
          )}
        />
        <Controller
          name="addressId"
          control={methods.control}
          render={({ field }) => (
            <AddressesList addresses={addresses} {...field} />
          )}
        />
        <DeliveryTime />
        <OrderNote />
        <CartPaymentDetails />
        <CheckoutPagesFooter btnLabel="تایید و ادامه" type="submit" />
      </form>
    </FormProvider>
  );
}
