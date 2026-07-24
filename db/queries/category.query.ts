'use server';

import { Prisma } from '@/generated/prisma/client';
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

export const fetchParentCategories = async () =>
  await db.category.findMany({ where: { parentId: null } });
