'use server';

import {
  getOrCreateCart,
  getOrCreateCartItem,
} from '@/db/mutations/cart.mutation';
import { fetchUserWithCartById } from '@/db/queries/user.query';
import paths from '@/shared/paths';
import {
  cartItemSchema,
  CartItemSchemaType,
} from '@/shared/schemas/cartItem.schema';
import getAuth from '@/shared/services/auth.service';
import { ToFormState } from '@/shared/types';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { redirect } from 'next/navigation';

type AddToCartFormState = ToFormState<CartItemSchemaType>;

export async function AddToCartAction(
  _: AddToCartFormState,
  formData: FormData,
): Promise<AddToCartFormState> {
  const rawFields = Object.fromEntries(formData);

  const result = cartItemSchema.safeParse(rawFields);

  if (!result.success) {
    return {
      errors: {
        _form: [],
        ...result.error.flatten().fieldErrors,
      },
      values: rawFields,
    };
  }

  const { quantity, variantId } = result.data;

  try {
    const { user } = await getAuth();

    if (!user) {
      throw new Error('ابتدا وارد حساب کاربری خود شوید.');
    }

    const dbUser = await fetchUserWithCartById(user.id);

    if (!dbUser) {
      throw new Error('کاربر یافت نشد.');
    }

    const cart = await getOrCreateCart(dbUser.id);

    await getOrCreateCartItem({
      cartId: cart.id,
      quantity,
      variantId,
    });
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    console.error('[AddToCartAction]', error);

    return {
      errors: {
        _form: [
          error instanceof Error
            ? error.message
            : 'خطای غیرمنتظره‌ای رخ داد. لطفاً دوباره تلاش کنید.',
        ],
      },
      values: rawFields,
    };
  }

  redirect(paths.home);
}


// 'use server';

// import {
//   getOrCreateCart,
//   getOrCreateCartItem,
// } from '@/db/mutations/cart.mutation';
// import { fetchUserWithCartById } from '@/db/queries/user.query';
// import paths from '@/shared/paths';
// import {
//   cartItemSchema,
//   CartItemSchemaType,
// } from '@/shared/schemas/cartItem.schema';
// import { loginSchema } from '@/shared/schemas/login.schema';
// import getAuth from '@/shared/services/auth.service';
// import { ToFormState } from '@/shared/types';
// import { APIError } from 'better-auth/api';
// import { isRedirectError } from 'next/dist/client/components/redirect-error';
// import { redirect } from 'next/navigation';

// type AddToCartFormState = ToFormState<CartItemSchemaType>;

// export async function AddToCartAction(
//   formState: AddToCartFormState,
//   formData: FormData,
// ): Promise<AddToCartFormState> {
//   const rawFields = Object.fromEntries(formData);

//   const { success, error, data } = cartItemSchema.safeParse(rawFields);

//   if (!success)
//     return {
//       errors: { _form: [''], ...error.flatten().fieldErrors },
//       values: rawFields,
//     };

//   const { quantity, variantId } = data;

//   try {
//     const { user: _user } = await getAuth();

//     if (!_user) throw new Error('کاربر وارد نشده. ابتدا وارد شوید');

//     const user = await fetchUserWithCartById(_user.id);

//     if (!user) throw new Error('خطا داخلی');

//     const { id: cartId } = await getOrCreateCart(user?.id);

//     const result = await getOrCreateCartItem({ cartId, quantity, variantId });
//   } catch (err) {
//     if (isRedirectError(err)) {
//       throw err;
//     }

//     let message = 'ورود با خطا مواجه شد. لطفاً دوباره تلاش کنید.';

//     if (err instanceof APIError) {
//       if (
//         err.message === 'INVALID_EMAIL_OR_PASSWORD' ||
//         err.status === 401 ||
//         err.status === 400
//       ) {
//         message = 'ایمیل یا رمز عبور اشتباه است.';
//       }
//     } else if (err instanceof Error) {
//       console.error('Login Core Error:', err.message);
//       message = 'ارتباط با سرور برقرار نشد. لطفاً بعداً تلاش کنید.';
//     }

//     return {
//       errors: {
//         _form: [message],
//       },
//       values: { email },
//     };
//   }

//   redirect(paths.home);
// }
