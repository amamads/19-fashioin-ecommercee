import db from '@/db';
import { fetchAttributesWithValues } from '@/db/queries/attribute.query';
import { fetchCategoryBySlugWithParent } from '@/db/queries/category.query';
import { fetchColors } from '@/db/queries/color.query';
import { fetchFilteredProducts } from '@/db/queries/product.query';
import FiltersSheet from '@/features/products/components/FilterSheet';
import ProductsHeader from '@/features/products/components/ProductsHeader';
import ProductsList from '@/features/products/components/ProductsList';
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
  });

  const products = await fetchFilteredProducts(filters);

  console.log(await db.cartItem.findMany());

  return (
    <div className="space-y-6 pt-3 pb-16">
      <ProductsHeader
        category={category}
        filterSheet={<FiltersSheet colors={colors} attributes={attributes} />}
      />
      <ProductsList products={products} />
    </div>
  );
}
