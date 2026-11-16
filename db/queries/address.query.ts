'use server';

import { unstable_cache } from 'next/cache';
import db from '..';
import cacheTags from '@/shared/consts/cache-tags';

export const fetchAddressesByUserId = unstable_cache(
  async (userId: string) => await db.address.findMany({ where: { userId } }),
  ['address-by-user'],
  { tags: [cacheTags.addresses] },
);
