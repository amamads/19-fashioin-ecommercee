'use client';

import SharedAccountHead from '@/features/account/components/SharedAccountHead';
import FormTextInput from '@/shared/components/FormTextInput';
import { Button } from '@/shared/components/ui/button';
import useAuth from '@/shared/hooks/useAuth';
import paths from '@/shared/paths';
import { redirect } from 'next/navigation';

export default function ProfilePage() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) redirect(paths.auth.index);

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <SharedAccountHead title="اطلاعات حساب کاربری" />
      <form className="col-flex gap-5" dir="rtl">
        <FormTextInput
          name="firtsName"
          errors={undefined}
          floatingLabel="نام"
          showAlwaysFloatingLabel
        />
        <FormTextInput
          name="lastName"
          errors={undefined}
          floatingLabel="نام خانوادگی"
          showAlwaysFloatingLabel
        />
        <FormTextInput
          name="phone"
          errors={undefined}
          floatingLabel="شماره موبایل"
          showAlwaysFloatingLabel
        />
        <FormTextInput
          name="email"
          errors={undefined}
          floatingLabel="ایمیل"
          showAlwaysFloatingLabel
          optional
        />

        <Button variant="default" type="submit" disabled className="mt-auto">
          ذخیره تغییرات
        </Button>
      </form>
    </div>
  );
}
