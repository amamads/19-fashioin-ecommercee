import { fetchProducts } from '@/db/queries/product.query';
import { cn } from '@/lib/utils';
import Product from '@/shared/components/Product';
import { PropsWithClassName } from '@/shared/types';
import { ProductWithRelations } from '@/shared/types/db';

export default async function ProductsList({
  className,
  products,
}: PropsWithClassName & {
  products: ProductWithRelations[] | undefined;
}) {
  return (
    <div className={cn(className, 'grid grid-cols-2 gap-x-4 gap-y-6')}>
      {products &&
        products.map((product) => (
          <Product key={product.id} product={product} />
        ))}
    </div>
  );
}
