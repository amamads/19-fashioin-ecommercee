'use client';

import SharedAccountHead from '@/features/account/components/SharedAccountHead';
import FormTextInput from '@/shared/components/FormTextInput';
import { Button } from '@/shared/components/ui/button';
import useAuth from '@/shared/hooks/useAuth';
import paths from '@/shared/paths';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProfilePage() {
  const { isLoggedIn, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.replace(paths.auth.index);
    }
  }, [isLoading, isLoggedIn, router]);

  if (isLoading || !isLoggedIn) return null;

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <SharedAccountHead title="اطلاعات حساب کاربری" />
      <form className="col-flex gap-5" dir="rtl">
        <FormTextInput
          name="name"
          errors={undefined}
          floatingLabel="نام"
          showAlwaysFloatingLabel
          defaultValue={user?.name ?? ''}
          readOnly
        />
        <FormTextInput
          name="email"
          errors={undefined}
          floatingLabel="ایمیل"
          showAlwaysFloatingLabel
          defaultValue={user?.email ?? ''}
          readOnly
        />

        <Button variant="default" type="submit" disabled className="mt-auto">
          ذخیره تغییرات
        </Button>
      </form>
    </div>
  );
}
