import { Address } from '@/generated/prisma/client';
import AddressBox from '@/shared/components/AddressBox';
import { FieldError } from '@/shared/components/ui/field';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

export default function SelectAddresses({
  addresses,
  name,
  value,
  onChange,
}: {
  addresses: Address[];
  name: string;
  value?: string;
  onChange: (val: string) => void;
}) {
  const [internalValue, setInternalValue] = useState('');

  const currentValue = value ?? internalValue;
  const handleChange = onChange ?? setInternalValue;
  const {
    formState: { errors },
  } = useFormContext();
  const fieldError = errors[name];

  return (
    <div className="grid w-full gap-2">
      {addresses.map((address) => (
        <button
          type="button"
          key={address.id}
          onClick={() => handleChange(address.id)}
        >
          <AddressBox
            address={address}
            isSelected={currentValue === address.id}
          />
        </button>
      ))}
      {fieldError && <FieldError errors={[fieldError]} />}
    </div>
  );
}
