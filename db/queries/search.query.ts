'use server';

import db from '..';

const FALLBACK_TERMS = [
  'مانتو',
  'پیراهن',
  'شلوار',
  'کت',
  'کفش',
  'دامن',
  'لباس مجلسی',
  'ست',
];

export const fetchPopularSearchTerms = async (take = 8) => {
  try {
    const categories = await db.category.findMany({
      where: {
        OR: [
          { products: { some: { isPublished: true } } },
          {
            subCategories: {
              some: { products: { some: { isPublished: true } } },
            },
          },
        ],
      },
      select: {
        name: true,
      },
      orderBy: [{ products: { _count: 'desc' } }, { name: 'asc' }],
      take: take * 3,
    });

    const seen = new Set<string>();
    const terms: string[] = [];

    for (const c of categories) {
      const name = c.name?.trim();
      if (!name || seen.has(name)) continue;
      seen.add(name);
      terms.push(name);
      if (terms.length >= take) break;
    }

    if (terms.length > 0) return terms;
    return FALLBACK_TERMS.slice(0, take);
  } catch {
    return FALLBACK_TERMS.slice(0, take);
  }
};
