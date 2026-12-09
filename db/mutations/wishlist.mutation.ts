'use server';

import db from '..';

export const addToWishlist = async (userId: string, productId: string) =>
  await db.wishlist.create({ data: { userId, productId } });

export const removeFromWishlist = async (userId: string, productId: string) =>
  await db.wishlist.deleteMany({
    where: { userId, productId },
  });
