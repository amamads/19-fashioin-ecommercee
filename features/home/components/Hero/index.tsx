'use client';

import Badges from '@/features/home/components/Hero/Badges';
import { cn } from '@/lib/utils';
import { BodyXs, DisplaySm, H2 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import paths from '@/shared/paths';
import { PropsWithClassName } from '@/shared/types';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Banners from './Banners';
import useResponsive from '@/shared/hooks/useResponsive';

export default function Hero({ className }: PropsWithClassName) {
  const { lg } = useResponsive();
  const Heading = lg ? DisplaySm : H2;
  return (
    <div
      className={cn(
        'grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-center',
        className,
      )}
    >
      <div>
        <Heading>
          لباس‌هایی که <span className="bg-primary-tint-1 px-1">داستان</span>{' '}
          شما را روایت می‌کنند
        </Heading>
        <BodyXs className="mt-2 max-w-xl text-neutral-10 sm:text-base">
          هر لباس با دقت و عشق طراحی شده تا به شما احساس زیبایی و اعتماد به نفس
          بدهد.
        </BodyXs>
        <Badges className="mt-3" />

        <Button className="mt-6 w-full sm:w-auto sm:min-w-56" asChild>
          <Link className="gap-2" href={paths.store.products}>
            <span>مشاهده کالکشن ها</span>
            <ArrowLeft />
          </Link>
        </Button>
      </div>

      <Banners className="lg:mt-0" />
    </div>
  );
}
