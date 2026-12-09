import { fetchProductBySlug } from '@/db/queries/product.query';
import ProductGallery from '@/features/products/components/ProductGallery';
import ProductInfo from '@/features/products/components/ProductInfo';
import { notFound } from 'next/navigation';

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = await fetchProductBySlug(slug);
  if (!product) return notFound();

  return (
    <div className="grid gap-6 pb-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
      <ProductGallery images={product.images} />
      <ProductInfo product={product} />
    </div>
  );
}
