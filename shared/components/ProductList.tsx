import { fetchWishlistItemsByUserId } from '@/db/queries/wishlist.query';
import { cn } from '@/lib/utils';
import Product from '@/shared/components/Product';
import getAuth from '@/shared/services/auth.service';
import { PropsWithClassName } from '@/shared/types';
import { ProductWithRelations } from '@/shared/types/db';

export default async function ProductsList({
  className,
  products,
}: PropsWithClassName & {
  products: ProductWithRelations[] | undefined;
}) {
  const { user } = await getAuth();

  const wishListIds = user
    ? new Set(
        (await fetchWishlistItemsByUserId(user.id)).map((i) => i.productId),
      )
    : undefined;

  return (
    <div className={cn(className, 'grid grid-cols-2 gap-x-4 gap-y-6')}>
      {products &&
        products.map((product) => (
          <Product
            key={product.id}
            product={product}
            isInWishList={wishListIds?.has(product.id)}
          />
        ))}
    </div>
  );
}
