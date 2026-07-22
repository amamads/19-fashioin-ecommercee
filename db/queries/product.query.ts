'use server';

import { Prisma } from '@/generated/prisma/client';
import db from '..';

const includeAllRelations = {
  images: true,
  attributes: true,
  category: true,
  collections: true,
  features: true,
  variants: {
    include: {
      color: true,
    },
  },
  reviews: {
    include: {
      user: true,
    },
  },
} satisfies Prisma.ProductInclude;

export const fetchProducts = async () =>
  await db.product.findMany({
    include: includeAllRelations,
  });

export const fetchProductBySlug = async (slug: string) =>
  await db.product.findFirst({ where: { slug }, include: includeAllRelations });
