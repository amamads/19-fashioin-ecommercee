'use server';

import { fetchWishlistItemsByUserId } from '@/db/queries/wishlist.query';
import SharedAccountHead from '@/features/account/components/SharedAccountHead';
import { H1 } from '@/shared/components/atoms/Typography';
import ProductsList from '@/shared/components/ProductList';
import getAuth from '@/shared/services/auth.service';

export default async function Favorites() {
  const { user } = await getAuth();
  const wishListProducts = user
    ? (await fetchWishlistItemsByUserId(user.id)).map((i) => i.product)
    : undefined;

  return (
    <div className='space-y-6'>
      <SharedAccountHead title="لیست علاقه مندی ها" />
      {wishListProducts && wishListProducts?.length > 0 ? (
        <ProductsList products={wishListProducts} />
      ) : (
        <H1>علاقه مندی ای وجود ندارد</H1>
      )}
    </div>
  );
}
