'use client';

import { ControllerRenderProps, FieldError } from 'react-hook-form';
import FormTextInput from '../FormTextInput';
import { AddressSchemaType } from '@/shared/schemas/address.schema';

export default function PostalCodeInput({
  field,
  error,
}: {
  field: ControllerRenderProps<AddressSchemaType, 'postalCode'>;
  error?: FieldError;
}) {
  return (
    <FormTextInput
      floatingLabel="کد پستی"
      {...field}
      onChange={(e) => {
        const onlyDigits = e.target.value.replace(/\D/g, '');
        const limited = onlyDigits.slice(0, 10);
        field.onChange(limited);
      }}
      type="text"
      inputMode="numeric"
      maxLength={10}
      errors={error}
      showAlwaysFloatingLabel
    />
  );
}
