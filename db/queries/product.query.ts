'use server'

import { Prisma } from "@/generated/prisma/client";
import db from ".."

const includeAllRelations = {
  images: true,
  variants: true,
  attributes: true,
  category: true,
  collections: true,
  features: true,
  reviews: true,
}


export const fetchProducts = async () => await db.product.findMany({
  include: includeAllRelations
});

export const fetchProductBySlug = async (slug: string) => await db.product.findFirst({ where: { slug }, include: includeAllRelations })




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