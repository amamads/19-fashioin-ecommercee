'use server';

import { AddressSchemaOutputType } from '@/shared/schemas/address.schema';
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

export const deleteAddressById = async (id: string) =>
  await db.address.delete({ where: { id } });

export const updateAddress = async ({
  id,
  title,
  fullName,
  phone,
  province,
  city,
  address,
  postalCode,
  isDefault,
}: AddressSchemaOutputType & { id: string }) =>
  await db.address.update({
    where: { id },
    data: {
      title,
      fullName,
      phone,
      province,
      city,
      address,
      postalCode,
      isDefault,
    },
  });
