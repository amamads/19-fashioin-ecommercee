import { upsertOrder } from '@/db/mutations/order.mutation';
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
): Promise<OrderFormState> {
  try {
    const { user } = await getAuth();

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

    await upsertOrder({
      ...data,
      userId: user.id,
      items: cartItems,
      subtotal,
      total,
    });
  } catch (err) {
    if (isRedirectError(err)) {
      throw err;
    }

    return {
      errors: { _form: ['خطا در ثبت سفارش. لطفاً دوباره تلاش کنید.'] },
      values: data,
    };
  }

  return {
    errors: {},
  };
}
