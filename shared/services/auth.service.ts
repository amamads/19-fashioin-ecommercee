'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { selectSetUserIsLoggedIn, useCartStore } from '../stores/cart.store';

export default async function getAuth() {
  const session = await auth.api.getSession({ headers: await headers() });

  return { user: session?.user, isLoggedIn: !!session?.user };
}

