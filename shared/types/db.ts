import { Prisma } from '@/generated/prisma/client';

// *______ get ______*

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: {
    images: true;
    attributes: true;
    category: true;
    collections: true;
    features: true;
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

// *______ other ______*
export type CartItemParams = {
  cartId: string;
  variantId: string;
  quantity?: number;
};
