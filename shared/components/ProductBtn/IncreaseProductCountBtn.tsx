import { Button } from '@/shared/components/ui/button';
import { PlusIcon } from 'lucide-react';
import { PropsWithChildren } from 'react';

export default function IncreaseProductCountBtn({
  onClick,
  children,
}: {
  onClick?: () => void;
} & PropsWithChildren) {
  return (
    <Button
      {...onClick}
      type="button"
      variant="outline"
      size="icon"
      className="size-10!"
    >
      {children || <PlusIcon />}
    </Button>
  );
}
