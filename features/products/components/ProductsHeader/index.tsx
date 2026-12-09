'use client';

import { cn } from '@/lib/utils';
import { Caption, H5 } from '@/shared/components/atoms/Typography';
import { PropsWithClassName } from '@/shared/types';
import { CategoryWithParent } from '@/shared/types/db';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ReactNode } from 'react';
import SortSheet from './SortSheet';

export default function ProductsHeader({
  className,
  category,
  filterSheet,
  productsCount,
}: PropsWithClassName & {
  category: CategoryWithParent | null;
  filterSheet: ReactNode;
  productsCount: number;
}) {
  const router = useRouter();
  const hasCategory = !!category;

  return (
    <div className={cn(className, 'space-y-2')}>
      <H5 className="flex gap-2 items-center">
        <button onClick={() => router.back()}>
          <ArrowRight className="size-6 text-neutral-11" />
        </button>
        <span>
          {hasCategory ? (
            <>
              <span>{category.parent?.name}</span>
              {' - '}
              <span>{category.name}</span>
            </>
          ) : (
            <span>دسته بندی</span>
          )}
        </span>
      </H5>
      <div className="flex justify-between items-center">
        <Caption>تعداد محصولات: {productsCount} کالا</Caption>
        <div className="space-x-2">
          {filterSheet}
          <SortSheet />
        </div>
      </div>
    </div>
  );
}
