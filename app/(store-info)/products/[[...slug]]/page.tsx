import { fetchCategoryBySlugWithParent } from '@/db/queries/category.query';
import { fetchColors } from '@/db/queries/color.query';
import {
  fetchProducts,
  fetchProductsByCategoryId,
} from '@/db/queries/product.query';
import FiltersSheet from '@/features/products/components/FilterSheet';
import ProductsHeader from '@/features/products/components/ProductsHeader';
import ProductsList from '@/features/products/components/ProductsList';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const slug = (await params).slug;

  const category =
    slug && slug.length > 0
      ? await fetchCategoryBySlugWithParent(slug[0])
      : null;

  const products = category
    ? await fetchProductsByCategoryId(category.id)
    : await fetchProducts();

  return (
    <div className="pt-3 pb-16 space-y-6">
      <ProductsHeader
        category={category}
        filterSheet={<FiltersSheet />}
      />
      <ProductsList products={products} />
    </div>
  );
}
