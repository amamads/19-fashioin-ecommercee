import { fetchAttributesWithValues } from '@/db/queries/attribute.query';
import { fetchCategoryBySlugWithParent } from '@/db/queries/category.query';
import { fetchColors } from '@/db/queries/color.query';
import { fetchFilteredProducts } from '@/db/queries/product.query';
import { fetchWishlistItemsByUserId } from '@/db/queries/wishlist.query';
import FiltersSheet from '@/features/products/components/FilterSheet';
import ProductsHeader from '@/features/products/components/ProductsHeader';
import ProductList from '@/shared/components/ProductList';
import getAuth from '@/shared/services/auth.service';
import { getProductFilters } from '@/features/products/utils';

interface PageProps {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ProductPage({ params, searchParams }: PageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const categorySlug = resolvedParams.slug?.[0];

  const [category, colors, attributes] = await Promise.all([
    categorySlug ? fetchCategoryBySlugWithParent(categorySlug) : null,
    fetchColors(),
    fetchAttributesWithValues(),
  ]);

  const filters = getProductFilters({
    categoryId: category?.id,
    resolvedSearchParams,
    search:
      typeof resolvedSearchParams.search === 'string'
        ? resolvedSearchParams.search
        : undefined,
    take: typeof resolvedSearchParams.search === 'string' ? 40 : undefined,
  });

  const [products, auth] = await Promise.all([
    fetchFilteredProducts(filters),
    getAuth(),
  ]);

  const wishlistIds = auth.user
    ? (await fetchWishlistItemsByUserId(auth.user.id)).map((i) => i.productId)
    : undefined;

  return (
    <div className="space-y-6 pt-3 pb-16">
      <ProductsHeader
        productsCount={products.length}
        category={category}
        filterSheet={<FiltersSheet colors={colors} attributes={attributes} />}
      />
      <ProductList products={products} wishlistIds={wishlistIds} />
    </div>
  );
}
