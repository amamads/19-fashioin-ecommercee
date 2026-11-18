import cacheTags from '@/shared/consts/cache-tags';
import { unstable_cache } from 'next/cache';
import db from '..';
import { productIncludeAllRelations } from '../includes';

export const fetchWishlistItemByUserId = async (
  userId: string,
  productId: string,
) =>
  await db.wishlist.findUnique({
    where: {
      userId_productId: { userId, productId },
    },
    select: { id: true },
  });

export const fetchWishlistItemsByUserId = unstable_cache(
  async (userId: string) =>
    await db.wishlist.findMany({
      where: { userId },
      include: {
        product: {
          include: productIncludeAllRelations,
        },
      },
      orderBy: { createdAt: 'desc' },
    }),
  ['user-wishlist'],
  { tags: [cacheTags.wishList] },
);
