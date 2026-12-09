'use client';

import { Button } from '@/shared/components/ui/button';
import { ProductWithRelations } from '@/shared/types/db';
import ColorSquare from '../atoms/ColorSquare';
import { SizeSquare } from '../atoms/SizeSquare';
import { cn } from '@/lib/utils';

export default function VariantSelector({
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
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
        {variants.map(({ size, id, color: { hex } }) => {
          const checked = selectedVariantId === id;
          return (
            <Button
              variant="outline"
              size="icon"
              type="button"
              onClick={() => onChange(id)}
              key={id}
              className={cn(
                'z-10 flex h-auto w-full items-center justify-center gap-2 px-2 py-2',
                checked && 'border-3 bg-success-shade-1/10',
              )}
            >
              <ColorSquare hex={hex} checked={checked} />
              <SizeSquare size={size} checked={checked} />
            </Button>
          );
        })}
      </div>
    </div>
  );
}
