'use client';

import { fetchWishlistProductIds } from '@/actions/wishlist.action';
import { cn } from '@/lib/utils';
import Product from '@/shared/components/Product';
import { PropsWithClassName } from '@/shared/types';
import { ProductWithRelations } from '@/shared/types/db';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type SearchHeader = {
  shown: number;
  total: number;
  viewAllHref?: string;
};

export type ProductListType = PropsWithClassName & {
  products: ProductWithRelations[] | undefined;
  layout?: 'grid' | 'scroll';
  searchHeader?: SearchHeader;
  wishlistIds?: Set<string> | string[];
};

let wishlistIdsPromise: Promise<string[]> | null = null;

function loadWishlistIds() {
  if (!wishlistIdsPromise) {
    wishlistIdsPromise = fetchWishlistProductIds().catch(() => []);
  }
  return wishlistIdsPromise;
}

export default function ProductList({
  className,
  products,
  layout = 'grid',
  searchHeader,
  wishlistIds,
}: ProductListType) {
  const [fetchedWishlistIds, setFetchedWishlistIds] = useState<string[]>();

  useEffect(() => {
    if (wishlistIds !== undefined) return;

    let active = true;
    loadWishlistIds().then((ids) => {
      if (active) setFetchedWishlistIds(ids);
    });

    return () => {
      active = false;
    };
  }, [wishlistIds]);

  const source = wishlistIds ?? fetchedWishlistIds;
  const resolvedWishlistIds =
    source instanceof Set ? source : source ? new Set(source) : undefined;

  const list = products ?? [];

  return (
    <div className={cn('space-y-3', className)}>
      {searchHeader && (
        <div className="flex w-full items-center justify-between gap-3">
          {searchHeader.viewAllHref ? (
            <Link
              href={searchHeader.viewAllHref}
              className="inline-flex h-10 items-center justify-center rounded-lg py-2 text-center text-sm font-normal leading-5 text-zinc-700"
            >
              مشاهده همه
            </Link>
          ) : (
            <span />
          )}
          <div className="text-right text-sm font-normal leading-6 text-zinc-800">
            نمایش {searchHeader.shown.toLocaleString('fa-IR')} نتیجه از{' '}
            {searchHeader.total.toLocaleString('fa-IR')} نتیجه
          </div>
        </div>
      )}

      <div
        className={cn(
          layout === 'grid'
            ? 'grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4'
            : 'flex gap-3 overflow-x-auto pb-1 no-scrollbar',
        )}
      >
        {list.map((product) => (
          <Product
            key={product.id}
            product={product}
            isInWishList={resolvedWishlistIds?.has(product.id)}
            className={cn(
              layout === 'scroll' && 'w-40 shrink-0 sm:w-44 lg:w-48',
            )}
          />
        ))}
      </div>
    </div>
  );
}
