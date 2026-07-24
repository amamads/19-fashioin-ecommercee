'use server';

import { Prisma } from '@/generated/prisma/client';
import db from '..';

const includeAllRelations = {
  images: true,
  attributes: true,
  collections: true,
  features: true,
  category: {
    include: {
      parent: true,
    },
  },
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
    orderBy: {
      createdAt: 'asc',
    },
  });

export const fetchProductsByProductSlug = async (slug: string) =>
  await db.product.findMany({
    where: { slug },
    include: includeAllRelations,
    orderBy: {
      createdAt: 'asc',
    },
  });

export const fetchProductsByCategoryId = async (categoryId: string) =>
  await db.product.findMany({
    where: { categoryId },
    include: includeAllRelations,
    orderBy: {
      createdAt: 'asc',
    },
  });

export const fetchProductBySlug = async (slug: string) =>
  await db.product.findFirst({ where: { slug }, include: includeAllRelations });
