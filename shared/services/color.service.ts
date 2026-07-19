import { fetchColorsByIds } from "@/db/queries/color.query";
import { ProductVariant } from "@/generated/prisma/client";

export default async function fetchColorsByVariants(variants: ProductVariant[]) {

    const colorIds = Array.from(new Set(variants.map((v) => v.colorId)));
    return await fetchColorsByIds(colorIds);
}