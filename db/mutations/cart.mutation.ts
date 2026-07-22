'use server';

import db from '..';

export const getOrCreateCart = async (userId: string) =>
  await db.cart.upsert({
    where: { userId },
    update: {},
    create: {
      userId,
    },
  });

// export const createCart = async (userId: string) =>
//     await db.cart.create({ data: { userId } })

export const getOrCreateCartItem = async ({
  cartId,
  quantity,
  variantId,
}: {
  cartId: string;
  quantity: number;
  variantId: string;
}) =>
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
