import { Checkbox } from '@/shared/components/ui/checkbox';
import { Label } from '@/shared/components/ui/label';
import { AttributesWithValues } from '@/shared/types/db';

interface FilterCheckboxGroupProps {
  attribute: AttributesWithValues | undefined;
  value: string[] | undefined;
  onChange: (values: string[]) => void;
}

export default function FilterCheckboxGroupWithLabel({
  attribute,
  onChange,
  value = [],
}: FilterCheckboxGroupProps) {
  function handleOnCheckedChange(slug: string) {
    const currentValues = value ?? [];
    const isChecked = currentValues.includes(slug);

    const updatedValues = isChecked
      ? currentValues.filter((valueId) => valueId !== slug)
      : [...currentValues, slug];

    onChange(updatedValues);
  }

  return (
    <div className="space-y-4">
      {attribute?.values.map(({ value: attrValue, id, slug }) => {
        const checked = value?.includes(slug);

        return (
          <div key={id} className="flex items-center gap-2">
            <Checkbox
              id={slug}
              checked={checked}
              onCheckedChange={() => handleOnCheckedChange(slug)}
            />
            <Label htmlFor={id}>{attrValue}</Label>
          </div>
        );
      })}
    </div>
  );
}
