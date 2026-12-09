import { fetchDiscountProducts } from '@/db/queries/product.query';
import { H5 } from '@/shared/components/atoms/Typography';
import ProductList from '@/shared/components/ProductList';
import ScrollXAreaWithBtns from '@/shared/components/ScrollXAreaWithBtns';
import { PropsWithClassName } from '@/shared/types';
import { BadgePercent } from 'lucide-react';

export default async function DiscountProducts({
  className,
}: PropsWithClassName) {
  const disProducts = await fetchDiscountProducts();

  return (
    <ScrollXAreaWithBtns
      className={className}
      header={
        <H5 className="flex gap-2">
          <BadgePercent className="size-5" />
          <span>محصولات تخفیف‌دار</span>
        </H5>
      }
    >
      <ProductList products={disProducts} layout="scroll" />
    </ScrollXAreaWithBtns>
  );
}
