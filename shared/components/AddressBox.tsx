import { Address } from '@/generated/prisma/client';
import { cn } from '@/lib/utils';
import { CaptionSm } from '@/shared/components/atoms/Typography';
import { Card } from '@/shared/components/ui/card';
import { Dot, MapPin, PenLine, Phone, Trash, User } from 'lucide-react';

export default function AddressBox({
  address: { id, fullName, address, phone },
  isSelected,
}: {
  address: Address;
  isSelected?: boolean;
}) {
  return (
    <Card
      className={cn(isSelected && 'ring-primary!', 'text-neutral-11 p-6')}
      key={id}
    >
      <div className="flex gap-2">
        <CaptionSm className="text-inherit! flex gap-1 text-justify">
          <MapPin className="size-4 text-neutral-9" />
          <span>{address}</span>
        </CaptionSm>
        <div className="flex gap-4">
          <Trash className="size-4 text-neutral-9" />
          <PenLine className="size-4 text-neutral-9" />
        </div>
      </div>
      <div className="flex items-center">
        <CaptionSm className="text-inherit! flex gap-1">
          <User className="size-4 text-neutral-9" />
          <span>{fullName}</span>
        </CaptionSm>
        <Dot className="text-neutral-7" />
        <CaptionSm className="text-inherit! flex gap-1">
          <Phone className="size-4 text-neutral-9" />
          <span>{phone}</span>
        </CaptionSm>
      </div>
    </Card>
  );
}
