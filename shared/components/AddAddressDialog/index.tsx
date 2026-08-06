'use client';

import { Dispatch, SetStateAction } from 'react';
import { H2 } from '../atoms/Typography';
import {
  Dialog,
  DialogContent,
  DialogHeader
} from '../ui/dialog';
import AddAddressForm from './AddAddressForm';

export default function AddAddressDialog({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="pt-10 space-y-6">
        <DialogHeader className="">
          <H2 className="text-center">ساخت ادرس جدید</H2>
        </DialogHeader>
        <AddAddressForm setOpen={setOpen} />
      </DialogContent>
    </Dialog>
  );
}
