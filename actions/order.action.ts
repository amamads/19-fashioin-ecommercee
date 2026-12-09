'use server';

import { upsertOrder } from '@/db/mutations/order.mutation';
import { Order } from '@/generated/prisma/client';
import { OrderSchemaType } from '@/shared/schemas/order.schema';
import getAuth from '@/shared/services/auth.service';
import { ToFormState } from '@/shared/types';
import { isRedirectError } from 'next/dist/client/components/redirect-error';

type OrderFormState = ToFormState<OrderSchemaType>;

type OrderItemInput = {
  variantId: string;
  quantity: number;
  price: number;
};

export async function createOrderAction(
  data: OrderSchemaType,
  cartItems: OrderItemInput[],
  postPrice: number,
): Promise<OrderFormState & { order?: Order }> {
  try {
    const { user } = await getAuth();
    let order = null;

    if (!user)
      return {
        errors: {
          _form: ['برای ثبت آدرس ابتدا باید وارد حساب کاربری خود شوید.'],
        },
        values: data,
      };

    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const total = subtotal + postPrice;

    order = await upsertOrder({
      ...data,
      userId: user.id,
      items: cartItems,
      subtotal,
      total,
    });

    return {
      errors: {},
      order,
    };
  } catch (err) {
    if (isRedirectError(err)) {
      throw err;
    }

    console.error(err);

    return {
      errors: { _form: ['خطا در ثبت سفارش. لطفاً دوباره تلاش کنید.'] },
      values: data,
    };
  }
}
