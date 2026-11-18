'use client';

import { cn } from '@/lib/utils';
import Product from '@/shared/components/Product';
import { PropsWithClassName } from '@/shared/types';
import { ProductWithRelations } from '@/shared/types/db';
import Link from 'next/link';

type SearchHeader = {
  shown: number;
  total: number;
  viewAllHref?: string;
};

export default function ProductList({
  className,
  products,
  wishlistIds,
  layout = 'grid',
  searchHeader,
}: PropsWithClassName & {
  products: ProductWithRelations[] | undefined;
  wishlistIds?: Set<string> | string[];
  layout?: 'grid' | 'scroll';
  searchHeader?: SearchHeader;
}) {
  const resolvedWishlistIds =
    wishlistIds instanceof Set
      ? wishlistIds
      : wishlistIds
        ? new Set(wishlistIds)
        : undefined;

  const list = products ?? [];

  return (
    <div className={cn('space-y-3', className)}>
      {searchHeader && (
        <div className="flex w-80 max-w-full items-center justify-between">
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
            ? 'grid grid-cols-2 gap-x-4 gap-y-6'
            : 'flex gap-3 overflow-x-auto pb-1 no-scrollbar',
        )}
      >
        {list.map((product) => (
          <Product
            key={product.id}
            product={product}
            isInWishList={resolvedWishlistIds?.has(product.id)}
            className={cn(layout === 'scroll' && 'w-40 shrink-0')}
          />
        ))}
      </div>
    </div>
  );
}
