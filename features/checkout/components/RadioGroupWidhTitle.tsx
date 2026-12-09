'use client';
import { H5 } from '@/shared/components/atoms/Typography';
import { Label } from '@/shared/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/shared/components/ui/radio-group';
import { FieldError } from '@/shared/components/ui/field';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

export default function RadioGroupWidhTitle({
  title,
  values,
  name,
  value,
  onChange,
}: {
  title: string;
  values: { value: string; label: string }[];
  name: string;
  value?: string;
  onChange?: (val: string) => void;
}) {
  const [internalValue, setInternalValue] = useState(values[0]?.value);
  const {
    formState: { errors },
  } = useFormContext();

  const currentValue = value ?? internalValue;
  const handleChange = onChange ?? setInternalValue;
  const fieldError = errors[name];

  return (
    <div className="space-y-4">
      <H5>{title}</H5>
      <RadioGroup
        className="flex flex-col gap-4 rounded-md border p-4 sm:flex-row sm:flex-wrap sm:gap-6"
        value={currentValue}
        onValueChange={handleChange}
      >
        {values.map(({ value: val, label }) => (
          <div className="flex gap-1" key={val}>
            <RadioGroupItem value={val} id={`${val}-option`} />
            <Label htmlFor={`${val}-option`}>{label}</Label>
          </div>
        ))}
      </RadioGroup>
      {fieldError && <FieldError errors={[fieldError]} />}
    </div>
  );
}
