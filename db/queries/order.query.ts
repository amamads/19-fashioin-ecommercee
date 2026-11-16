'use server';

import db from '..';

export const fetchOrderById = async (orderId: string) =>
  await db.order.findFirst({
    where: { id: orderId },
    include: { items: true },
  });

export const fetchOrdersByUser = async (userId: string) =>
  await db.order.findMany({
    where: { userId },
    include: { items: true, address: true },
  });
