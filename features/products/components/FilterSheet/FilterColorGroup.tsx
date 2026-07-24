import { Color } from '@/generated/prisma/client';
import ColorSquare from '../atoms/ColorSquare';

export default function FilterColorGroup({
  colors,
  onChange,
  value = [],
}: {
  colors: Color[];
  value: string[] | undefined;
  onChange: (values: string[]) => void;
}) {
  function handleSelect(slug: string) {
    const currentValues = value ?? [];
    const isChecked = currentValues.includes(slug);

    const updatedValues = isChecked
      ? currentValues.filter((valueId) => valueId !== slug)
      : [...currentValues, slug];

    onChange(updatedValues);
  }

  return (
    <div className="grid grid-cols-8 gap-y-2.5 w-full">
      {colors.map(({ hex, id, slug }) => {
        const isColorSelected = value ? value.includes(slug) : false;
        return (
          <ColorSquare
            hex={hex}
            key={id}
            checked={isColorSelected}
            onClick={handleSelect.bind(null, slug)}
          />
        );
      })}
    </div>
  );
}
