'use client';

import { toggleWishlist } from '@/actions/wishlist.action';
import { useTransition } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

export default function WishListBtn({
  productId,
  isInWishList,
}: {
  productId: string;
  isInWishList?: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  function handleToggle() {
    startTransition(async () => {
      await toggleWishlist(productId);
    });
  }

  return (
    <button
      className="absolute top-3 right-3"
      onClick={handleToggle}
      disabled={isPending}
    >
      {isInWishList ? (
          <FaHeart className="size-6 text-red-500" />
        ) : (
          <FaRegHeart className="size-6 text-neutral-8" />
      )}
    </button>
  );
}
