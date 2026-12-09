'use server';

import { StoreCartItemType } from '@/shared/types/store';
import db from '..';
import { CartItemParams } from '@/shared/types/db';
import getAuth from '@/shared/services/auth.service';

export const getOrCreateCart = async (userId: string) =>
  await db.cart.upsert({
    where: { userId },
    update: {},
    create: {
      userId,
    },
  });

export const upsertCartItem = async ({
  cartId,
  quantity,
  variantId,
}: CartItemParams) =>
  await db.cartItem.upsert({
    where: {
      cartId_variantId: {
        cartId,
        variantId,
      },
    },
    update: {
      quantity: {
        increment: quantity,
      },
      variantId,
    },
    create: {
      cartId,
      quantity,
      variantId,
    },
  });

export const decreaseCartItemQuantity = async ({
  cartId,
  variantId,
}: CartItemParams) =>
  await db.cartItem.update({
    where: {
      cartId_variantId: {
        cartId,
        variantId,
      },
    },
    data: {
      quantity: {
        decrement: 1,
      },
    },
  });

export const removeCartItem = async ({ cartId, variantId }: CartItemParams) =>
  await db.cartItem.delete({
    where: {
      cartId_variantId: {
        cartId,
        variantId,
      },
    },
  });

export const syncCartWithDb = async (
  cartId: string,
  items: StoreCartItemType[],
) => {
  try {
    const syncOperations = items.map(({ quantity, variantId }) =>
      db.cartItem.upsert({
        where: {
          cartId_variantId: {
            cartId,
            variantId,
          },
        },
        update: {
          quantity,
        },
        create: {
          cartId: cartId,
          variantId,
          quantity,
        },
      }),
    );

    await Promise.all(syncOperations);

    const updatedItems = await db.cartItem.findMany({
      where: { cartId },
    });
    return { success: true, items: updatedItems };
  } catch {
    return { success: false, message: 'خطا در همگام‌سازی سبد خرید' };
  }
};

export const deleteCartItems = async () => {
  const { user } = await getAuth();
  if (!user?.id) return;

  await db.cartItem.deleteMany({
    where: {
      cart: {
        userId: user.id,
      },
    },
  });
};
