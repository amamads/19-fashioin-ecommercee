'use client';

import { Address } from '@/generated/prisma/client';
import AddressForm from '@/shared/components/AddAddressDialog/AddAddressForm';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/shared/components/ui/dialog';
import { PenLine } from 'lucide-react';
import { useState } from 'react';

export default function AddressEditDialog({ address }: { address: Address }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="text-neutral-9 hover:text-primary transition-colors p-1">
          <PenLine className="size-4" />
        </button>
      </DialogTrigger>
      <DialogContent className="pt-10 space-y-6">
        <AddressForm setOpen={setOpen} address={address} isEdit/>
      </DialogContent>
    </Dialog>
  );
}
