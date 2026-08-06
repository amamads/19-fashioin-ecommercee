'use server';

import {
  AddressSchemaOutputType
} from '@/shared/schemas/address.schema';
import db from '..';

export const createAddress = async ({
  title,
  fullName,
  phone,
  province,
  city,
  address,
  userId,
  postalCode,
  isDefault,
}: AddressSchemaOutputType & { userId: string }) =>
  await db.address.create({
    data: {
      title,
      fullName,
      phone,
      province,
      city,
      address,
      userId,
      postalCode,
      isDefault,
    },
  });
