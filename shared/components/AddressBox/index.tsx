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
    <Card className={cn(isSelected && 'ring-primary!', 'text-neutral-11 p-6')}>
      <div className="flex justify-between gap-2">
        <CaptionSm className="text-inherit! flex gap-1 text-justify">
          <MapPin className="size-4 text-neutral-9" />
          <span>
            {province} ، {city} ، {addressPath}
          </span>
        </CaptionSm>
        <div className="flex gap-4 items-center">
          <AddressDeleteDialog addressId={id} />
          <AddressEditDialog address={address} />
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
