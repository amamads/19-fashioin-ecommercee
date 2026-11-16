'use server';

import { CartItemParams } from '@/shared/types/db';
import db from '..';

export const fetchCartByUserId = async (userId: string) =>
  await db.cart.findFirst({ where: { userId } });

export const fetchCartItem = async ({ cartId, variantId }: CartItemParams) =>
  db.cartItem.findUnique({
    where: {
      cartId_variantId: { cartId, variantId },
    },
  });
export const fetchCartItems = async (cartId: CartItemParams['cartId']) =>
  db.cartItem.findMany({
    where: {
      cartId,
    },
  });

export const fetchCartItemsByVariantId = async (variantsId: string[]) =>
  await db.cartItem.findMany({
    where: {
      variantId: { in: variantsId },
    },
    include: {
      variant: {
        include: {
          color: true,
          product: {
            include: {
              images: true,
            },
          },
        },
      },
    },
  });
