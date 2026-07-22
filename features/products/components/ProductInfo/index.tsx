import { averageNums, cn } from '@/lib/utils';
import { PropsWithClassName } from '@/shared/types';
import { CommentWithUser, ProductWithRelations } from '@/shared/types/db';
import AddToCartForm from './AddToCartForm';
import ProductHeader from './ProductHeader';
import ProductSpecsAndPrice from './ProductSpecsAndPrice';
import ProductTabs from './ProductTabs';

export default async function ProductInfo({
  className,
  product,
}: PropsWithClassName & { product: ProductWithRelations }) {
  const {
    name,
    price,
    comparePrice,
    description,
    variants,
    shortDescription,
    features,
    reviews,
  } = product;

  const rating = averageNums(reviews.map(({ rating }) => rating));

  return (
    <div className={cn('col-flex gap-4', className)}>
      <ProductHeader
        name={name}
        commentsCount={reviews.length}
        rating={rating}
      />
      <ProductSpecsAndPrice
        comparePrice={comparePrice}
        price={price}
        features={features}
        shortDescription={shortDescription}
      />
      <AddToCartForm variants={variants} />
      <ProductTabs description={description} comments={reviews} />
    </div>
  );
}
