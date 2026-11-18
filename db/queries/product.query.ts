'use server';

import { ProductFiltersType } from '@/features/products/types';
import { Size } from '@/generated/prisma/client';
import db from '..';
import { productIncludeAllRelations } from '../includes';


export const fetchProducts = async () =>
  await db.product.findMany({
    include: productIncludeAllRelations,
    orderBy: {
      createdAt: 'asc',
    },
  });

export const fetchProductsByProductSlug = async (slug: string) =>
  await db.product.findMany({
    where: { slug },
    include: productIncludeAllRelations,
    orderBy: {
      createdAt: 'asc',
    },
  });

export const fetchProductsByCategoryId = async (categoryId: string) =>
  await db.product.findMany({
    where: { categoryId },
    include: productIncludeAllRelations,
    orderBy: {
      createdAt: 'asc',
    },
  });


export const fetchProductBySlug = async (slug: string) =>
  await db.product.findFirst({ where: { slug }, include: productIncludeAllRelations });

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
    include: productIncludeAllRelations,
  });
}
