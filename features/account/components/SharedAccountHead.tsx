'use client';
import { H3 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { ArrowRight } from 'lucide-react';
<<<<<<< HEAD
import { usePathname, useRouter } from 'next/navigation';
import { accountTabs } from '../consts';

export default function SharedAccountHead() {
  const router = useRouter();
  const pathname = usePathname();

  const tab = accountTabs.find((t) => t.href === pathname);
  if (!tab) return <div></div>;

  return (
    <div className="grid grid-cols-3 items-center">
=======
import { useRouter } from 'next/navigation';
import { PropsWithChildren } from 'react';

export default function SharedAccountHead({
  title,
  children,
}: { title: string } & PropsWithChildren) {
  const router = useRouter();

  return (
    <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center gap-2">
>>>>>>> ee4a79d099e22ee4bd5521a1debd6f7206a1b350
      <Button
        onClick={() => router.back()}
        variant="ghost"
        size="none"
        className="justify-self-start"
      >
        <ArrowRight className="size-6" />
      </Button>

<<<<<<< HEAD
      <H3 className="text-nowrap justify-self-center">{tab.title}</H3>

      <div className="justify-self-end" />
=======
      <H3 className="text-center text-lg sm:text-xl">{title}</H3>

      <div className="justify-self-end">{children}</div>
>>>>>>> ee4a79d099e22ee4bd5521a1debd6f7206a1b350
    </div>
  );
}
