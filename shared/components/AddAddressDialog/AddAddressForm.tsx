'use client';

import {
  createAddressAction,
  updateAddressAction,
} from '@/actions/address.action';
import cities from '@/shared/consts/cities.json';
import provinces from '@/shared/consts/provinces.json';
import {
  addressFormDefaultData,
  addressSchema,
  AddressSchemaOutputType,
  AddressSchemaType,
} from '@/shared/schemas/address.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { CaptionSm } from '../atoms/Typography';
import FormTextInput from '../FormTextInput';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import { Field, FieldError, FieldGroup } from '../ui/field';
import PostalCodeInput from './PostalCodeInput';
import SelectCity from './SelectCity';
import SelectProvince from './SelectProvince';

export default function AddressForm({
  setOpen,
  address,
  isEdit = false,
}: {
  setOpen: Dispatch<SetStateAction<boolean>>;
  address?: AddressSchemaOutputType & { id: string };
  isEdit?: boolean;
}) {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: addressFormDefaultData,
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const selectedProvince = watch('province');

  useEffect(() => {
    if (address && isEdit) {
      const province = provinces.find(
        ({ name }) => name === address.province,
      ) as AddressSchemaType['province'] | undefined;

      const city = cities.find(({ name }) => name === address.city) as
        | AddressSchemaType['city']
        | undefined;

      reset({
        title: address.title,
        fullName: address.fullName,
        phone: address.phone,
        province: province,
        city: city,
        address: address.address,
        postalCode: address.postalCode,
        isDefault: address.isDefault,
      });
    }
  }, [address, isEdit, reset]);

  async function onSubmit(data: AddressSchemaOutputType) {
    if (isEdit && address) {
      const result = await updateAddressAction(address.id, data);

      const hasErrors = Object.keys(result.errors ?? {}).length > 0;

      if (hasErrors) {
        if (result.errors?._form) {
          setError('root', { message: result.errors._form[0] });
        }

        for (const [key, messages] of Object.entries(result.errors ?? {})) {
          if (messages && messages.length > 0) {
            setError(key as keyof AddressSchemaType, {
              message: messages[0],
            });
          }
        }

        return;
      }
    } else {
      const result = await createAddressAction(data);

      const hasErrors = Object.keys(result.errors ?? {}).length > 0;

      if (hasErrors) {
        if (result.errors?._form) {
          setError('root', { message: result.errors._form[0] });
        }

        for (const [key, messages] of Object.entries(result.errors ?? {})) {
          if (messages && messages.length > 0) {
            setError(key as keyof AddressSchemaType, {
              message: messages[0],
            });
          }
        }

        return;
      }
    }
    setOpen(false);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          control={control}
          name="title"
          render={({ field, fieldState: { error } }) => (
            <FormTextInput
              floatingLabel="عنوان"
              {...field}
              errors={error}
              showAlwaysFloatingLabel
            />
          )}
        />
        <Controller
          control={control}
          name="fullName"
          render={({ field, fieldState: { error } }) => (
            <FormTextInput
              floatingLabel="شخص گیرنده"
              {...field}
              errors={error}
              showAlwaysFloatingLabel
            />
          )}
        />
        <Controller
          control={control}
          name="phone"
          render={({ field, fieldState: { error } }) => (
            <FormTextInput
              floatingLabel="شماره تماس"
              {...field}
              errors={error}
              showAlwaysFloatingLabel
            />
          )}
        />
        <Controller
          control={control}
          name="postalCode"
          render={({ field, fieldState: { error } }) => (
            <PostalCodeInput field={field} error={error} />
          )}
        />
        <div className="flex gap-2">
          <Controller
            control={control}
            name="province"
            render={({ field, fieldState: { error } }) => (
              <Field>
                <SelectProvince {...field} />
                <FieldError errors={[error]} />
              </Field>
            )}
          />
          <Controller
            control={control}
            name="city"
            render={({ field, fieldState: { error } }) => (
              <Field>
                <SelectCity {...field} provinceId={selectedProvince.id} />
                <FieldError errors={[error]} />
              </Field>
            )}
          />
        </div>
        <Controller
          control={control}
          name="address"
          render={({ field, fieldState: { error } }) => (
            <FormTextInput
              floatingLabel="ادرس کامل"
              {...field}
              errors={error}
              showAlwaysFloatingLabel
            />
          )}
        />
        <Controller
          control={control}
          name="isDefault"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <Field className="flex-row">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="is-default-checkbox"
                  checked={value}
                  onCheckedChange={(i) => onChange(i)}
                />
                <CaptionSm
                  className="text-primary-shade-2!"
                  as="label"
                  htmlFor="is-default-checkbox"
                >
                  انتخاب به عنوان پیش فرض
                </CaptionSm>
              </div>
              <FieldError errors={[error]} />
            </Field>
          )}
        />
        <Button type="submit">{isEdit ? 'بروزرسانی آدرس' : 'ثبت آدرس'}</Button>
        {errors.root && <FieldError errors={[errors.root]} />}
      </FieldGroup>
    </form>
  );
}
