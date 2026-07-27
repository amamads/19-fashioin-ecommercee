'use client';

import {
  addressFormDefaultData,
  addressSchema,
  AddressSchemaOutputType,
  AddressSchemaType,
} from '@/shared/schemas/address.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { CaptionSm } from '../atoms/Typography';
import FormTextInput from '../FormTextInput';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import { Field, FieldError, FieldGroup } from '../ui/field';
import PostalCodeInput from './PostalCodeInput';
import SelectCity from './SelectCity';
import SelectProvince from './SelectProvince';
import { Dispatch, SetStateAction } from 'react';
import { createAddressAction } from '@/actions/address.action';

export default function AddressForm({
  setOpen,
}: {
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const {
    control,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: addressFormDefaultData,
  });

  async function onSubmit(data: AddressSchemaOutputType) {
    console.log(data);
    const result = await createAddressAction(data);
    console.log(result);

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
    setOpen(false);
  }

  // eslint-disable-next-line react-hooks/incompatible-library
  const selectedProvince = watch('province');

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
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <Field>
                <SelectProvince value={value} onChange={onChange} />
                <FieldError errors={[error]} />
              </Field>
            )}
          />
          <Controller
            control={control}
            name="city"
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <Field>
                <SelectCity
                  value={value}
                  onChange={onChange}
                  provinceId={selectedProvince?.id}
                />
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
        <Button type="submit">ثبت آدرس</Button>
        {errors.root && <FieldError errors={[errors.root]} />}
      </FieldGroup>
    </form>
  );
}
