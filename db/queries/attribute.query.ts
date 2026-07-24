'use server';

import db from '..';

export const fetchAttributesWithValue = async () =>
  await db.attribute.findMany({ include: { values: true } });
