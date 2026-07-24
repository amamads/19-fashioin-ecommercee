import { Prisma } from '@/generated/prisma/client';

// *______ get ______*

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: {
    images: true;
    attributes: true;
    collections: true;
    features: true;
    category: {
      include: {
        parent: true;
      };
    };
    reviews: {
      include: {
        user: true;
      };
    };
    variants: {
      include: {
        color: true;
      };
    };
  };
}>;

export type CommentWithUser = Prisma.ReviewGetPayload<{
  include: {
    user: true;
  };
}>;

export type CategoryWishSubs = Prisma.CategoryGetPayload<{
  include: {
    subCategories: {
      select: {
        id: true;
        slug: true;
        name: true;
      };
    };
  };
}>;

export type CategoryWithParent = Prisma.CategoryGetPayload<{
  include: {
    parent: true;
  };
}>;

export type AttributesWithValues = Prisma.AttributeGetPayload<{
  include: {
    values: true;
  };
}>;

// *______ other ______*
export type CartItemParams = {
  cartId: string;
  variantId: string;
  quantity?: number;
};
