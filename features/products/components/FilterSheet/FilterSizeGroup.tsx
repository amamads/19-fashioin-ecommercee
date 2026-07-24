import { Size } from '@/generated/prisma/enums';
import { size } from 'zod';
import { SizeSquare } from '../atoms/SizeSquare';

export default function FilterSizeGroup({
  onChange,
  value = [],
}: {
  value: string[] | undefined;
  onChange: (values: string[]) => void;
}) {
  const sizes = Object.entries(Size).map((size) => size[0]);

  function handleSelect(size: string) {
    const currentValues = value ?? [];
    const isChecked = currentValues.includes(size);

    const updatedValues = isChecked
      ? currentValues.filter((valueId) => valueId !== size)
      : [...currentValues, size];

    onChange(updatedValues);
  }

  return (
    <div className="grid grid-cols-8 gap-y-2.5 w-full">
      {sizes.map((size) => {
        const isSelected = value ? value.includes(size) : false;
        return (
          <SizeSquare
            key={size}
            size={size}
            checked={isSelected}
            onClick={() => handleSelect(size)}
          />
        );
      })}
    </div>
  );
}
