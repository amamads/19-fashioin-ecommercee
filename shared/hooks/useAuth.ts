"use client";

import { useSession } from "@/lib/auth-client";

export default function useAuth() {
  const { data, isPending } = useSession();

  return {
    isLoggedIn: !!data?.user,
    user: data?.user,
    isLoading: isPending,
  };
}