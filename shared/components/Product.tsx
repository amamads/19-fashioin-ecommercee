import { cn } from "@/lib/utils";
import Image from "next/image";
import paths from "../paths";
import { PropsWithClassName } from "../types";
import { BodySm, CaptionSm } from "./atoms/Typography";
import { fetchColorsByIds } from "@/db/queries/color.query";
import { ProductWithRelations } from "@/db/queries/product.query";
import Link from "next/link";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import ColoredSquare from "../ColoredSquare";

export default async function Product({
  className,
  product,
}: PropsWithClassName & { product: ProductWithRelations }) {
  const { name, slug, price, comparePrice, isPublished, images, variants } =
    product;

  const colorIds = Array.from(new Set(variants.map((v) => v.colorId)));
  const colors = await fetchColorsByIds(colorIds);

  const mainImage = images.find((img) => img.order === 1);
  return (
    <div className={cn(className, "space-y-2.5 text-right")}>
      <div className="relative w-42 min-h-60">
        <Image
          src={mainImage?.url as string}
          alt={mainImage?.alt as string}
          className="min-w-41.75 object-cover"
          fill
          // width={167}
          // height={239}
        />
        <button className="absolute top-3 right-3">
          {isPublished ? (
            <FaRegHeart className="size-6 text-neutral-8" />
          ) : (
            <FaHeart className="size-6 text-neutral-8" />
          )}
        </button>
      </div>
      <Link className="space-y-2.5" href={paths.store.productShow(slug)}>
        <BodySm>{name}</BodySm>
        <div className="flex gap-1">
          {colors.map(({ hex }) => (
            <ColoredSquare key={hex} hex={hex} />
          ))}
        </div>
        <div className="flex gap-2 items-center">
          <CaptionSm className="text-neutral-8 line-through">
            {comparePrice}
          </CaptionSm>
          <BodySm>
            <span>{price.toLocaleString("fa")}</span>
            <span>تومان</span>
          </BodySm>
        </div>
      </Link>
    </div>
  );
}