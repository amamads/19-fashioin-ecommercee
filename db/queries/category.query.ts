'use server';

import db from '..';

export const fetchCategoriesWithSubs = async () =>
  await db.category.findMany({
    where: { parentId: null },
    orderBy: { name: 'asc' },
    include: {
      subCategories: {
        select: {
          id: true,
          slug: true,
          name: true,
        },
      },
    },
  });

export const fetchCategoryBySlugWithParent = async (slug: string) =>
  await db.category.findFirst({
    where: { slug },
    include: { parent: true },
  });

export const fetchParentCategoriesWithBadges = async () =>
  await db.category.findMany({
    where: { parentId: null },
    include: { badges: true },
    orderBy:{order:'asc'},
    take:8,
  });
