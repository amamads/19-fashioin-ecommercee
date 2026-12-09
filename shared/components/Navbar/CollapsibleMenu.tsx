import { cn } from '@/lib/utils';
import { PropsWithClassName, PropsWithOpen } from '@/shared/types';
import { PropsWithChildren } from 'react';
export default function CollapsibleMenu({
  children,
  className,
  open,
}: PropsWithClassName & PropsWithChildren & PropsWithOpen) {
  return (
    <menu
      className={cn(
        className,
        'absolute right-1/2 translate-x-1/2 top-full z-10 w-full overflow-hidden border-b bg-background px-default shadow-sm',
        open
          ? 'max-h-[85vh] overflow-y-auto py-6 transition-all duration-300'
          : 'max-h-0 border-b-0 py-0 transition-all duration-300',
      )}
    >
      {children}
    </menu>
  );
}
