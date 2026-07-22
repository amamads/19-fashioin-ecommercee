'use client';

import { ProductWithRelations } from '@/shared/types/db';
import ColorCheckbox from '../../atoms/ColorCheckbox';
import { SizeCheckbox } from '../../atoms/SizeCheckbox';
import { Button } from '@/shared/components/ui/button';

export default function SizesRadioGroup({
  variants,
  onChange,
  selectedVariantId,
}: {
  variants: ProductWithRelations['variants'];
  onChange: (id: string) => void;
  selectedVariantId: string;
}) {
  return (
    <div className="space-y-1.5">
      {/* <BodyXs>سایز بندی:</BodyXs> */}
      <div className="flex gap-2">
        {variants.map(({ size, id, color: { hex } }) => {
          const checked = selectedVariantId === id;
          console.log(selectedVariantId);
          return (
            <Button
              variant="outline"
              size="icon"
              type="button"
              onClick={() => onChange(id)}
              key={id}
              className="flex items-center gap-2"
            >
              <SizeCheckbox size={size} checked={checked} />
              <ColorCheckbox hex={hex} checked={checked} />
            </Button>
          );
        })}
      </div>
    </div>
  );
}
