'use server';

import { unstable_cache } from 'next/cache';
import db from '..';
import cacheTags from '@/shared/consts/cache-tags';

export const fetchAddressesByUserId = async (userId: string) =>
  unstable_cache(
    async () => await db.address.findMany({ where: { userId } }),
    ['address-by-user', userId],
    { tags: [cacheTags.addresses] },
  )();
