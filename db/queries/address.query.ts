'use server';

import { unstable_cache } from 'next/cache';
import db from '..';

export const fetchAddressesByUserId = unstable_cache(
    async (userId: string) =>
  await db.address.findMany({ where: { userId } }),
    ['address-by-user'],
    {tags:['addresses'],revalidate:120}
)
