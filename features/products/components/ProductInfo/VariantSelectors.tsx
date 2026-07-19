import { ProductVariant } from "@/generated/prisma/client";
import { BodyXs } from "@/shared/components/atoms/Typography";
import fetchColorsByVariants from "@/shared/services/color.service";
import ColorCheckbox from "../../atoms/ColorCheckbox";
import { SizeCheckbox } from "../../atoms/SizeCheckbox";

export default async function VariantSelectors({
  variants,
}: {
  variants: ProductVariant[];
}) {
  const colors = await fetchColorsByVariants(variants);
  return (
    <>
      <div className="space-y-1.5">
        <BodyXs>رنگ بندی:</BodyXs>
        <div className="flex gap-2">
          {colors.map(({ hex }) => (
            <ColorCheckbox hex={hex} key={hex} />
          ))}
        </div>
      </div>
      <div className="space-y-1.5">
        <BodyXs>سایز بندی:</BodyXs>
        <div className="flex gap-2">
          {variants.map(({ size }) => (
            <SizeCheckbox size={size} key={size} />
          ))}
        </div>
      </div>
    </>
  );
}
