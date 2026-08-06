import * as React from 'react';
import { cn } from '@/lib/utils';
import { CaptionSm } from '@/shared/components/atoms/Typography';
interface SizeSquareProps extends React.ComponentProps<'div'> {
  size: string;
  checked?: boolean;
}

function SizeSquare({ className, size, checked, ...props }: SizeSquareProps) {
  return (
    <div
      className={cn(
        'flex size-8 items-center justify-center rounded-xs cursor-pointer border border-input transition-colors',
        checked && 'border-primary bg-primary text-primary-foreground',
        className,
      )}
      {...props}
    >
      <CaptionSm className="text-inherit!">{size}</CaptionSm>
    </div>
  );
}

export { SizeSquare };
