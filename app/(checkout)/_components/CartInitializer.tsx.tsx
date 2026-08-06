// app/(checkout)/_components/CartInitializer.tsx
'use client';

import { useEffect } from 'react';
import { selectFetchCartDetails, useCartStore } from '@/shared/stores/cart.store';

export default function CartInitializer() {
  const fetchCartDetails = useCartStore(selectFetchCartDetails);

  useEffect(() => {
    fetchCartDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}