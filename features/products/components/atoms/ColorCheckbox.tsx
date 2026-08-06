import { cn } from '@/lib/utils';
import { Checkbox } from '@/shared/components/ui/checkbox';
import { PropsWithClassName } from '@/shared/types';
import React from 'react';

export default function ColorCheckbox({
  hex,
  className,
  ...props
}: { hex: string } & PropsWithClassName &
  React.ComponentProps<typeof Checkbox>) {
  return (
    <Checkbox
      style={
        {
          '--local-color': hex,
        } as React.CSSProperties
      }
      className={cn(
        className,
        'size-8 border-0 transition-all bg-(--local-color)! data-checked:outline-(--local-color)! data-checked:brightness-90! ',
      )}
      {...props}
    />
  );
}
