'use server';

import db from '..';

export const fetchAttributesWithValues = async () =>
  await db.attribute.findMany({ include: { values: true } });
