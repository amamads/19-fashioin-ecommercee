'use server';

import {
  addToWishlist,
  removeFromWishlist,
} from '@/db/mutations/wishlist.mutation';
import { fetchWishlistItemByUserId } from '@/db/queries/wishlist.query';
import cacheTags from '@/shared/consts/cache-tags';
import getAuth from '@/shared/services/auth.service';
import { updateTag } from 'next/cache';

export async function toggleWishlist(productId: string) {
  const { user } = await getAuth();

  if (!user) {
    return { success: false, message: 'ابتدا وارد شوید!' };
  }

  const { id: userId } = user;
  const existingItem = await fetchWishlistItemByUserId(userId, productId);

  if (existingItem) {
    await removeFromWishlist(userId, productId);
  } else {
    await addToWishlist(userId, productId);
  }

  updateTag(cacheTags.wishList);

  return { success: true, inWishlist: !existingItem };
}
