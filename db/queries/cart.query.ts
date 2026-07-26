'use server';

import { CartItemParams } from '@/shared/types/db';
import db from '..';
import { StoreCartItemType } from '@/shared/types/store';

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

// await db.product.findMany({
//   where: {
//     variants: { some: { id: { in: storeCartItem.map((s) => s.variantId) } } },
//   },
//   include: {
//     variants: {
//       where: {
//         id: { in: storeCartItem.map((s) => s.variantId) },
//       },
//     },
//   },
// });
