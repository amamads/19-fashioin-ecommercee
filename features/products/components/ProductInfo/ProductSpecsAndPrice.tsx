import { ProductFeature } from "@/generated/prisma/client";
import { BodyXs, CaptionSm, H6 } from "@/shared/components/atoms/Typography";

export default function ProductSpecsAndPrice({
  comparePrice,
  price,
  shortDescription,
  features,
}: {
  comparePrice: number | null;
  price: number;
  shortDescription: string;
  features: ProductFeature[];
}) {
  return (
    <>
      <div className="flex gap-2 items-center">
        {comparePrice && (
          <CaptionSm className="line-through">
            {comparePrice.toLocaleString('fa-IR')}
          </CaptionSm>
        )}
        <H6>
          <span>{price.toLocaleString('fa-IR')}</span> <span>تومان</span>
        </H6>
      </div>
      <div className="space-y-2">
        <BodyXs>{shortDescription}</BodyXs>
        <div className="col-flex gap-1">
          {features.map(({ title, value }) => (
            <CaptionSm key={title}>
              <span>{title}</span>:<span>{value}</span>
            </CaptionSm>
          ))}
        </div>
      </div>
    </>
  );
}
