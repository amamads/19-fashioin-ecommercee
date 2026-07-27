import { Address } from '@/generated/prisma/client';
import AddressBox from '@/shared/components/AddressBox';

export default function SelectAddresses({
  addresses,
}: {
  addresses: Address[];
}) {
  const isSelected = true;

  return (
    <div className="grid w-full gap-2">
      {addresses.map((address) => (
        <AddressBox key={address.id} address={address} />
      ))}
    </div>
  );
}
