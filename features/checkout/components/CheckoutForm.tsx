'use client';

import { Address } from '@/generated/prisma/client';
import {
  orderFromDefaultValues,
  orderSchema,
  OrderSchemaType,
} from '@/shared/schemas/order.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import AddressesList from './AddressesList';
import CartPaymentDetails from './CartPaymentDetails';
import CheckoutPagesFooter from './CeckoutPagesFooter';
import DeliveryTime from './DeliveryTime';
import OrderNote from './OrderNote';
import RadioGroupWidhTitle from './RadioGroupWidhTitle';
import SharedCheckoutHead from './SharedCheckoutHead';
import Stepper from './Stepper';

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

  const onSubmit = async (data: OrderSchemaType) => {
    console.log(data);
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
              // name="deliveryMethod"
              values={orederMethodItems}
              {...field}
            />
          )}
        />
        <Controller
          name="addressId"
          control={methods.control}
          render={({ field }) => (
            <AddressesList
              addresses={addresses}
              // name="addressId"
              {...field}
            />
          )}
        />
        <DeliveryTime />
        <OrderNote />
        <CartPaymentDetails />
        <CheckoutPagesFooter
          btnLabel="تایید و ادامه"
          type="submit"
        />
      </form>
    </FormProvider>
  );
}
