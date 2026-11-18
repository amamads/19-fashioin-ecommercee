import { Prisma } from '@/generated/prisma/client';

export const productIncludeAllRelations = {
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
