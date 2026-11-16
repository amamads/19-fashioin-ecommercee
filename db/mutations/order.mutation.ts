'use server';

import { DeliveryMethod } from '@/generated/prisma/client';
import db from '..';

export type CreateOrderInput = {
  userId: string;
  deliveryMethod: DeliveryMethod;
  addressId?: string;

  subtotal: number;
  total: number;

  items: {
    variantId: string;
    quantity: number;
    price: number;
  }[];
};

export const upsertOrder = async ({
  userId,
  deliveryMethod,
  addressId,
  subtotal,
  total,
  items,
}: CreateOrderInput) =>
  await db.order.create({
    data: {
      userId,
      deliveryMethod,
      addressId,
      subtotal,
      total,
      items: {
        create: items,
      },
    },
    include: {
      items: true,
    },
  });

export const deleteOrderById = async (id: string) =>
  await db.order.delete({ where: { id } });
