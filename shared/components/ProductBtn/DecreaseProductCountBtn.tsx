import { Button } from '@/shared/components/ui/button';
import { Minimize } from 'lucide-react';

export default function DecreaseProductCountBtn({
  onClick,
}: {
  onClick?: () => void;
}) {
  return (
    <Button
      {...onClick}
      variant="outline"
      size="icon"
      className="size-10!"
      type="button"
    >
      <Minimize />
    </Button>
  );
}
