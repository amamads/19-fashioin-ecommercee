'use client';

import { toggleWishlist } from '@/actions/wishlist.action';
import { useState, useTransition } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { toast } from 'sonner';

export default function WishListBtn({
  productId,
  isInWishList,
}: {
  productId: string;
  isInWishList?: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [active, setActive] = useState(!!isInWishList);

  function handleToggle(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    const next = !active;
    setActive(next);

    startTransition(async () => {
      const result = await toggleWishlist(productId);
      if (result && !result.success) {
        setActive(!next);
        if (result.message) toast(result.message);
      }
    });
  }

  return (
    <button
      type="button"
      className="absolute top-3 right-3"
      onClick={handleToggle}
      disabled={isPending}
    >
      {active ? (
        <FaHeart className="size-6 text-red-500" />
      ) : (
        <FaRegHeart className="size-6 text-neutral-8" />
      )}
    </button>
  );
}
