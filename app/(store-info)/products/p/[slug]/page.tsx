import db from '@/db';
import { fetchProductBySlug } from '@/db/queries/product.query';
import ProductGallery from '@/features/products/components/ProductGallery';
import ProductInfo from '@/features/products/components/ProductInfo';
import { notFound } from 'next/navigation';

export default async function ProductDetailsPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;

  const product = await fetchProductBySlug(slug);
  if (!product) return notFound();

  // const category = await db.category.findUnique({
  //   where: { slug: product.category.slug },
  //   include: {
  //     parent: true,
  //   },
  // });
  // console.log(category);
  return (
    <div className="space-y-4 pb-9">
      <ProductGallery images={product.images} />
      <ProductInfo product={product} />
    </div>
  );
}
