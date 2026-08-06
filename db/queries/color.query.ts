'use server';

import db from '..';

export const fetchColors = async () => await db.color.findMany();

export const fetchColorById = async (id: string) =>
  await db.color.findFirst({
    where: { id },
  });

export const fetchColorsByIds = async (ids: string[]) =>
  await db.color.findMany({
    where: { id: { in: ids } },
  });
