'use server';

import { createAddress } from '@/db/mutations/address.mutation';
import {
  addressSchema,
  AddressSchemaOutputType,
} from '@/shared/schemas/address.schema';
import getAuth from '@/shared/services/auth.service';
import { ToFormState } from '@/shared/types';
import { updateTag } from 'next/cache';
import { isRedirectError } from 'next/dist/client/components/redirect-error';

type AddressFormState = ToFormState<AddressSchemaOutputType>;

export async function createAddressActionForm(
  _: AddressFormState,
  formData: FormData,
): Promise<AddressFormState> {
  const rawFields = Object.fromEntries(formData);

  const { success, error, data } = addressSchema.safeParse(rawFields);

  if (!success) {
    return {
      errors: error.flatten().fieldErrors,
      values: rawFields,
    };
  }

  try {
    const { user } = await getAuth();

    if (!user) {
      return {
        errors: {
          _form: ['برای ثبت آدرس ابتدا باید وارد حساب کاربری خود شوید.'],
        },
        values: rawFields,
      };
    }

    await createAddress({ ...data, userId: user.id });
  } catch (err) {
    if (isRedirectError(err)) {
      throw err;
    }

    console.error('Create Address Error:', err);

    return {
      errors: { _form: ['خطا در ثبت آدرس. لطفاً دوباره تلاش کنید.'] },
      values: rawFields,
    };
  }

  return {
    errors: {},
  };
}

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

  updateTag('addresses');
  return {
    errors: {},
  };
}
