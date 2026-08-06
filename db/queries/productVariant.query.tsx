'use server';

import db from '..';

export const fetchProductsVariantByIdWithDetails = async (
  variantIds: string[],
) =>
  await db.productVariant.findMany({
    where: { id: { in: variantIds } },
    include: {
      color: true,
      product: {
        include: {
          images: true,
        },
      },
    },
  });
