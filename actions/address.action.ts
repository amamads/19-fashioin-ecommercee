'use server';

import { createAddress, deleteAddressById, updateAddress } from '@/db/mutations/address.mutation';
import cacheTags from '@/shared/consts/cache-tags';
import {
  AddressSchemaOutputType
} from '@/shared/schemas/address.schema';
import getAuth from '@/shared/services/auth.service';
import { ToFormState } from '@/shared/types';
import { updateTag } from 'next/cache';
import { isRedirectError } from 'next/dist/client/components/redirect-error';

type AddressFormState = ToFormState<AddressSchemaOutputType>;


export async function createAddressAction(
  data: AddressSchemaOutputType,
): Promise<AddressFormState> {
  try {
    const { user } = await getAuth();

    if (!user)
      return {
        errors: {
          _form: ['برای ثبت آدرس ابتدا باید وارد حساب کاربری خود شوید.'],
        },
        values: data,
      };

    await createAddress({ ...data, userId: user.id });
  } catch (err) {
    if (isRedirectError(err)) {
      throw err;
    }

    console.error('Create Address Error:', err);

    return {
      errors: { _form: ['خطا در ثبت آدرس. لطفاً دوباره تلاش کنید.'] },
      values: data,
    };
  }

  updateTag(cacheTags.addresses);
  return {
    errors: {},
  };
}

export async function deleteAddressAction(addressId: string) {
  await deleteAddressById(addressId);

  updateTag(cacheTags.addresses);
}

export async function updateAddressAction(
  id: string,
  data: AddressSchemaOutputType,
): Promise<AddressFormState> {
  try {
    const { user } = await getAuth();

    if (!user)
      return {
        errors: {
          _form: ['برای ویرایش آدرس ابتدا باید وارد حساب کاربری خود شوید.'],
        },
        values: data,
      };

    await updateAddress({ ...data, id });
  } catch (err) {
    if (isRedirectError(err)) {
      throw err;
    }

    console.error('Update Address Error:', err);

    return {
      errors: { _form: ['خطا در ویرایش آدرس. لطفاً دوباره تلاش کنید.'] },
      values: data,
    };
  }

  updateTag(cacheTags.addresses);
  return {
    errors: {},
  };
}