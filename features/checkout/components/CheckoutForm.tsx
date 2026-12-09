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
import CheckoutItemsDetails from './CheckoutItemsDetails';
import CheckoutPagesFooter from './CheckoutPagesFooter';
import DeliveryTime from './DeliveryTime';
import OrderNote from './OrderNote';
import RadioGroupWidhTitle from './RadioGroupWidhTitle';
import SharedCheckoutHead from './SharedCheckoutHead';
import Stepper from './Stepper';
import paths from '@/shared/paths';
import { FieldError } from '@/shared/components/ui/field';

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

    clearCart();
    router.push(paths.checkout.payment(String(result.order?.id)));
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="mx-auto w-full max-w-5xl space-y-6"
      >
        <SharedCheckoutHead title="تکمیل اطلاعات" />
        <Stepper step={2} />

        <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="space-y-6">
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
          </div>

          <div className="space-y-4 lg:sticky lg:top-24">
            <CheckoutItemsDetails />
            <CheckoutPagesFooter
              btnLabel="ثبت سفارش"
              type="submit"
              btnDisabled={methods.formState.isSubmitting}
            />
            {methods.formState.errors.root && (
              <FieldError errors={[methods.formState.errors.root]} />
            )}
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
