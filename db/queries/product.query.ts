'use server'

import { Prisma } from "@/generated/prisma/client";
import db from ".."

export const fetchProducts = async () => await db.product.findMany({
    include: {
        images: true,
        variants: true,
        attributes: true,
        category: true,
        collections: true,
        features: true,
        reviews: true,
    }
});
export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: {
    images: true;
    variants: true;
    attributes: true;
    category: true;
    collections: true;
    features: true;
    reviews: true;
  };
}>;