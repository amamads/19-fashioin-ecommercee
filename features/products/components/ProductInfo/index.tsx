import { ProductWithRelations } from "@/db/queries/product.query";
import { averageNums, cn } from "@/lib/utils";
import { Button } from "@/shared/components/ui/button";
import { PropsWithClassName } from "@/shared/types";
import { ShoppingCart } from "lucide-react";
import ProductHeader from "./ProductHeader";
import ProductSpecsAndPrice from "./ProductSpecsAndPrice";
import ProductTabs from "./ProductTabs";
import VariantSelectors from "./VariantSelectors";

export default function ProductInfo({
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
    <div className={cn("col-flex gap-4", className)}>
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
      <VariantSelectors variants={variants} />

      <Button className="">
        <ShoppingCart className="size-5" />
        <span>افزودن به سبد خرید</span>
      </Button>
      
      <ProductTabs description={description} />
    </div>
  );
}
