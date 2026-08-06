'use client';

import useAuth from '@/shared/hooks/useAuth';
import {
  selectClearStoreCart,
  selectFetchServerCart,
  selectSetUserIsLoggedIn,
  selectSyncCartWithServer,
  useCartStore,
} from '@/shared/stores/cart.store';
import { PropsWithChildren, useEffect, useRef } from 'react';

export default function AuthCartSyncProvider({ children }: PropsWithChildren) {
  const setUserIsLoggedIn = useCartStore(selectSetUserIsLoggedIn);
  const syncCartWithServer = useCartStore(selectSyncCartWithServer);
  const fetchServerCart = useCartStore(selectFetchServerCart);
  const clearCartStore = useCartStore(selectClearStoreCart);

  const { isLoggedIn } = useAuth();

  const prevIsLoggedIn = useRef(isLoggedIn);

  useEffect(() => {
    setUserIsLoggedIn(isLoggedIn);

    if (isLoggedIn) {
      if (prevIsLoggedIn.current) fetchServerCart();
      else syncCartWithServer();
    } else if (prevIsLoggedIn.current) clearCartStore();

    prevIsLoggedIn.current = isLoggedIn;
  }, [
    isLoggedIn,
    setUserIsLoggedIn,
    syncCartWithServer,
    clearCartStore,
    fetchServerCart,
  ]);

  return <>{children}</>;
}
