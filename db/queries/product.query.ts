'use server';

import { Prisma, Size } from '@/generated/prisma/client';
import db from '..';
import { ProductFiltersType } from '@/features/products/types';
import { StoreCartItemType } from '@/shared/types/store';

const includeAllRelations = {
  images: true,
  collections: true,
  features: true,
  attributes: {
    include: {
      attributeValue: true,
    },
  },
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

export async function fetchFilteredProducts(filters: ProductFiltersType) {
  return await db.product.findMany({
    where: {
      // *______ category ______*
      ...(filters.categoryId && {
        OR: [
          { categoryId: filters.categoryId },
          { category: { parentId: filters.categoryId } },
        ],
      }),

      // *______ price ______*
      ...(filters.minPrice || filters.maxPrice
        ? {
            price: {
              gte: filters.minPrice,
              lte: filters.maxPrice,
            },
          }
        : {}),

      // *______ color ______*
      ...(filters.colors && filters.colors.length > 0
        ? {
            variants: {
              some: {
                color: {
                  slug: { in: filters.colors },
                },
              },
            },
          }
        : {}),

      // *______ size ______*
      ...(filters.sizes && filters.sizes.length > 0
        ? {
            variants: {
              some: {
                size: {
                  in: filters.sizes as Size[],
                },
              },
            },
          }
        : {}),

      // *______ material ______*
      ...(filters.fabricMaterial && filters.fabricMaterial.length > 0
        ? {
            attributes: {
              some: {
                attributeValue: {
                  slug: { in: filters.fabricMaterial },
                },
              },
            },
          }
        : {}),

      // *______ body shape ______*
      ...(filters.bodyShape && filters.bodyShape.length > 0
        ? {
            attributes: {
              some: {
                attributeValue: {
                  slug: { in: filters.bodyShape },
                },
              },
            },
          }
        : {}),

      // *______ design ______*
      ...(filters.clothingDesign && filters.clothingDesign.length > 0
        ? {
            attributes: {
              some: {
                attributeValue: {
                  slug: { in: filters.clothingDesign },
                },
              },
            },
          }
        : {}),
    },
    orderBy: filters.sort,
    include: includeAllRelations,
  });
}
