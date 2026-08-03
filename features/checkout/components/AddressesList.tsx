'use client';

import { Address } from '@/generated/prisma/client';
import AddAddressDialog from '@/shared/components/AddAddressDialog';
import { BodyXs, H5 } from '@/shared/components/atoms/Typography';
import { Card } from '@/shared/components/ui/card';
import SelectAddresses from './SelectAddresses';
import { useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function AddressesList({
  addresses,
  name,
  value,
  onChange,
}: {
  addresses: Address[];
  name: string;
  value?: string;
  onChange?: (val: string) => void;
}) {
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <H5>لیست آدرس ها</H5>

        {addresses.length !== 0 && (
          <Button
            onClick={() => setOpenDialog((i) => !i)}
            variant="link"
            size="none"
            className="space-x-2"
          >
            <PlusCircle />
            <span>افزدون آدرس جدید</span>
          </Button>
        )}
      </div>

      {addresses.length === 0 ? (
        <Card className="items-center gap-6 px-5">
          <BodyXs className="text-neutral-9">
            شما در حال خاظر هیچ آدرسی ثبت نکرده اید!
          </BodyXs>
          <Button onClick={() => setOpenDialog((i) => !i)}>افزودن آدرس</Button>
        </Card>
      ) : (
        <SelectAddresses
          addresses={addresses}
          name={name}
          value={value}
          onChange={onChange}
        />
      )}
      <AddAddressDialog open={openDialog} setOpen={setOpenDialog} />
    </div>
  );
}
