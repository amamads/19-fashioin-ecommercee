'use server';

import { fetchCategoriesWithSubs } from '@/db/queries/category.query';

export async function getCategoriesWithSubs() {
  return await fetchCategoriesWithSubs();
}
