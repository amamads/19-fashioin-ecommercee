import { Address } from '@/generated/prisma/client';
import { cn } from '@/lib/utils';
import { CaptionSm } from '@/shared/components/atoms/Typography';
import { Card } from '@/shared/components/ui/card';
import { Dot, MapPin, Phone, User } from 'lucide-react';
import AddressDeleteDialog from './AddressDeleteDialog';
import AddressEditDialog from './AddressEditDialog';

export default function AddressBox({
  address,
  isSelected,
}: {
  address: Address;
  isSelected?: boolean;
}) {
  const { fullName, address: addressPath, phone, id, province, city } = address;
  return (
    <Card className={cn(isSelected && 'ring-primary!', 'p-4 text-neutral-11 sm:p-6')}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <CaptionSm className="text-inherit! flex gap-1 text-justify">
          <MapPin className="mt-0.5 size-4 shrink-0 text-neutral-9" />
          <span>
            {province} ، {city} ، {addressPath}
          </span>
        </CaptionSm>
        <div className="flex items-center gap-4 self-end sm:self-auto">
          <AddressDeleteDialog addressId={id} />
          <AddressEditDialog address={address} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
        <CaptionSm className="text-inherit! flex gap-1">
          <User className="size-4 text-neutral-9" />
          <span>{fullName}</span>
        </CaptionSm>
        <Dot className="hidden text-neutral-7 sm:block" />
        <CaptionSm className="text-inherit! flex gap-1">
          <Phone className="size-4 text-neutral-9" />
          <span>{phone}</span>
        </CaptionSm>
      </div>
    </Card>
  );
}
