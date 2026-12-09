import { Prisma } from '@/generated/prisma/client';

// *______ get ______*

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: {
    images: true;
    collections: true;
    features: true;
    attributes: {
      include: {
        attributeValue: true;
      };
    };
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

export type CartItemWithVariant = Prisma.CartItemGetPayload<{
  include: {
    variant: {
      include: {
        color: true;
        product: {
          include: {
            images: true;
          };
        };
      };
    };
  };
}>;
export type ProductsVariantDetails = Prisma.ProductVariantGetPayload<{
  include: {
    color: true;
    product: {
      include: {
        images: true;
      };
    };
  };
}>;

// *______ other ______*
export type CartItemParams = {
  cartId: string;
  variantId: string;
  quantity?: number;
};

export type CartItemWithVariantDetails = ProductsVariantDetails & {
  quantity: number;
};

export type OrderWithItems = Prisma.OrderGetPayload<{
  include: {
    items: true;
  };
}>;
