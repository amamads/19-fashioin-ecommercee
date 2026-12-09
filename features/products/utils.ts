import { Prisma } from '@/generated/prisma/client';

export function orderCondition(
  sort?: string,
): Prisma.ProductOrderByWithRelationInput {
  switch (sort) {
    case 'asc':
      return { name: 'asc' };
    case 'desc':
      return { name: 'desc' };
    case 'price-asc':
      return { price: 'asc' };
    case 'price-desc':
      return { price: 'desc' };
    case 'newest':
      return { createdAt: 'desc' };
    case 'most-popular':
      return { reviews: { _count: 'desc' } };
    default:
      return { createdAt: 'desc' };
  }
}

export const getProductFilters = ({
  categoryId,
  resolvedSearchParams,
  search,
  take,
}: {
  categoryId: string | undefined;
  resolvedSearchParams: { [key: string]: string | string[] | undefined };
  search?: string;
  take?: number;
}) => ({
  categoryId,
  colors:
    typeof resolvedSearchParams.colors === 'string'
      ? resolvedSearchParams.colors.split(',')
      : undefined,
  sizes:
    typeof resolvedSearchParams.sizes === 'string'
      ? resolvedSearchParams.sizes.split(',')
      : undefined,
  fabricMaterial:
    typeof resolvedSearchParams.fabricMaterial === 'string'
      ? resolvedSearchParams.fabricMaterial.split(',')
      : undefined,
  bodyShape:
    typeof resolvedSearchParams.bodyShape === 'string'
      ? resolvedSearchParams.bodyShape.split(',')
      : undefined,
  clothingDesign:
    typeof resolvedSearchParams.clothingDesign === 'string'
      ? resolvedSearchParams.clothingDesign.split(',')
      : undefined,
  minPrice: resolvedSearchParams.minPrice
    ? Number(resolvedSearchParams.minPrice)
    : undefined,
  maxPrice: resolvedSearchParams.maxPrice
    ? Number(resolvedSearchParams.maxPrice)
    : undefined,
  sort:
    typeof resolvedSearchParams.sort === 'string'
      ? orderCondition(resolvedSearchParams.sort)
      : undefined,
  search,
  take,
  discounted:
    typeof resolvedSearchParams.discounted === 'string'
      ? resolvedSearchParams.discounted === '1' ||
        resolvedSearchParams.discounted === 'true'
      : undefined,
});
