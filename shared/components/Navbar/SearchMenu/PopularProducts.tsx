import { cn } from '@/lib/utils';
import { PropsWithClassName } from '@/shared/types';
import { BodyXs } from '../../atoms/Typography';
import ProductList from '@/shared/components/ProductList';
import { ProductWithRelations } from '@/shared/types/db';

export default function PopularProducts({
  className,
  products,
  wishlistIds,
}: PropsWithClassName & { products?: ProductWithRelations[]; wishlistIds?: string[] }) {
  return (
    <div className={cn(className)}>
      <header className="flex items-center justify-between">
        <BodyXs>محبوب ترین ها</BodyXs>
      </header>
      <div className="mt-3">
        {products && products.length > 0 ? (
          <ProductList products={products} layout="scroll" wishlistIds={wishlistIds} />
        ) : null}
      </div>
    </div>
  );
}
