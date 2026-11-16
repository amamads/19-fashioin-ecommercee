'use client';

import AddAddressDialog from '@/shared/components/AddAddressDialog';
import { Button } from '@/shared/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { useState } from 'react';

export default function AddAddressBtn({ ...props }) {
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <>
      <Button
        {...props}
        onClick={() => setOpenDialog((i) => !i)}
        className="space-x-2 w-full"
      >
        <PlusCircle />
        <span>افزدون آدرس جدید</span>
      </Button>
      <AddAddressDialog open={openDialog} setOpen={setOpenDialog} />
    </>
  );
}
