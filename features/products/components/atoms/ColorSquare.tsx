import { cn } from '@/lib/utils';
import { PropsWithClassName } from '@/shared/types';
import { Check } from 'lucide-react';
import React from 'react';

export default function ColorSquare({
  hex,
  checked,
  className,
  ...props
}: {
  hex: string;
  checked?: boolean;
} & PropsWithClassName &
  React.ComponentProps<'div'>) {
  return (
    <div
      style={
        {
          '--local-color': hex,
        } as React.CSSProperties
      }
      className={cn(
        'size-8 rounded-xs cursor-pointer transition-all bg-(--local-color) flex-center',
        checked && 'outline outline-(--local-color) brightness-90',
        className,
      )}
      {...props}
    >
      <Check className={cn(checked || 'hidden', 'text-background')} />
    </div>
  );
}
