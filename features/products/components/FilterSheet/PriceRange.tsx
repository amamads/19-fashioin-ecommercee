'use client';

import { Caption } from "@/shared/components/atoms/Typography";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/shared/components/ui/input-group";
import { Slider } from "@/shared/components/ui/slider";

interface PriceRangeProps {
  minPrice?: number;
  maxPrice?: number;
  onMinPriceChange: (value: number | undefined) => void;
  onMaxPriceChange: (value: number | undefined) => void;
  minLimit?: number;
  maxLimit?: number;
  step?: number;
}

export default function PriceRange({
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  minLimit = 0,
  maxLimit = 5_000_000,
  step = 50_000,
}: PriceRangeProps) {
  const currentMin = minPrice ?? minLimit;
  const currentMax = maxPrice ?? maxLimit;

  const handleSliderChange = ([min, max]: number[]) => {
    onMinPriceChange(min);
    onMaxPriceChange(max);
  };

  return (
    <div className="pt-6">
      <Slider
        value={[currentMin, currentMax]}
        onValueChange={handleSliderChange}
        min={minLimit}
        max={maxLimit}
        step={step}
      />

      <div className="mt-4 flex items-center justify-between gap-2">
        <InputGroup className="h-10 w-40 flex px-3 rounded-sm">
          <InputGroupInput
            type="number"
            value={minPrice ?? ''}
            onChange={(e) => {
              const val = e.target.value ? Number(e.target.value) : undefined;
              onMinPriceChange(val);
            }}
            placeholder={minLimit.toLocaleString('fa-IR')}
          />
          <InputGroupAddon align="inline-end" className="p-0! font-normal text-foreground">
            تومان
          </InputGroupAddon>
        </InputGroup>

        <Caption>تا</Caption>

        <InputGroup className="h-10 w-40 flex px-3 rounded-sm">
          <InputGroupInput
            type="number"
            value={maxPrice ?? ''}
            onChange={(e) => {
              const val = e.target.value ? Number(e.target.value) : undefined;
              onMaxPriceChange(val);
            }}
            placeholder={maxLimit.toLocaleString('fa-IR')}
          />
          <InputGroupAddon align="inline-end" className="p-0! font-normal text-foreground">
            تومان
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  );
}