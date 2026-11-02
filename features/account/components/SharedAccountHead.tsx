'use client';
import { H3 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { accountTabs } from '../consts';

export default function SharedAccountHead() {
  const router = useRouter();
  const pathname = usePathname();

  const tab = accountTabs.find((t) => t.href === pathname);
  if (!tab) return <div></div>;

  return (
    <div className="grid grid-cols-3 items-center">
      <Button
        onClick={() => router.back()}
        variant="ghost"
        size="none"
        className="justify-self-start"
      >
        <ArrowRight className="size-6" />
      </Button>

      <H3 className="text-nowrap justify-self-center">{tab.title}</H3>

      <div className="justify-self-end" />
    </div>
  );
}
