import { fetchWishlistItemsByUserId } from '@/db/queries/wishlist.query';
import SharedAccountHead from '@/features/account/components/SharedAccountHead';
import { H1 } from '@/shared/components/atoms/Typography';
import ProductList from '@/shared/components/ProductList';
import paths from '@/shared/paths';
import getAuth from '@/shared/services/auth.service';
import { redirect } from 'next/navigation';

export default async function Favorites() {
  const { user } = await getAuth();
  if (!user) redirect(paths.auth.index);

  const wishListItems = await fetchWishlistItemsByUserId(user.id);
  const wishListProducts = wishListItems.map((i) => i.product);
  const wishListIds = wishListItems.map((i) => i.productId);

  return (
    <div className="space-y-6">
      <SharedAccountHead title="لیست علاقه مندی ها" />
      {wishListProducts.length > 0 ? (
        <ProductList products={wishListProducts} wishlistIds={wishListIds} />
      ) : (
        <H1>علاقه مندی ای وجود ندارد</H1>
      )}
    </div>
  );
}