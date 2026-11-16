'use client';
import { H3 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { PropsWithChildren } from 'react';

export default function SharedAccountHead({
  title,
  children,
}: { title: string } & PropsWithChildren) {
  const router = useRouter();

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

      <H3 className="text-nowrap justify-self-center">{title}</H3>

      <div className="justify-self-end">{children}</div>
    </div>
  );
}
