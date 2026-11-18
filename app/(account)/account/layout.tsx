import LayoutContainer from '@/shared/components/LayoutContainer';
import Navbar from '@/shared/components/Navbar';
import paths from '@/shared/paths';
import getAuth from '@/shared/services/auth.service';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'حساب کاربری',
  description: 'مدیریت حساب کاربری',
};

export default async function AccountLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user } = await getAuth();
  if (!user) redirect(paths.auth.index);

  return (
    <main>
      <Navbar />
      <LayoutContainer className="pt-8 pb-6">{children}</LayoutContainer>
    </main>
  );
}