'use server';

import { fetchAddressesByUserId } from '@/db/queries/address.query';
import AddAddressBtn from '@/features/account/components/AddAddressBtn';
import SharedAccountHead from '@/features/account/components/SharedAccountHead';
import AddressBox from '@/shared/components/AddressBox';
import { BodyXs } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { Card } from '@/shared/components/ui/card';
import paths from '@/shared/paths';
import getAuth from '@/shared/services/auth.service';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function AddressesPage() {
  const { user } = await getAuth();
  if (!user) redirect(paths.auth.index);

  const addresses = await fetchAddressesByUserId(user.id);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <SharedAccountHead title="لیست آدرس‌ها" />

      <div className="space-y-3">
        {addresses.length === 0 ? (
          <Card className="p-12 text-center border-neutral-4">
            <BodyXs className="text-neutral-9">
              هنوز آدرسی ثبت نکرده‌اید.
            </BodyXs>
            <AddAddressBtn variant="outline" />
          </Card>
        ) : (
          <>
            {addresses.map((address) => (
              <AddressBox key={address.id} address={address} />
            ))}
          </>
        )}
      </div>
      <AddAddressBtn />
    </div>
  );
}
