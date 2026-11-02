'use client';
import { signOut } from '@/lib/auth-client';
import { Button } from '@/shared/components/ui/button';
import paths from '@/shared/paths';
import { LogOutIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LogoutBtn() {
  const router = useRouter();
  const logoutFn = async () => {
    await signOut();
    router.push(paths.home);
  };
  return (
    <div>
      <Button
        variant="link"
        className="text-destructive-tint-4 pr-4 space-x-2 text-sm"
        size="icon"
        onClick={logoutFn}
      >
        <LogOutIcon className="size-5" />
        <span>خروج</span>
      </Button>
    </div>
  );
}
