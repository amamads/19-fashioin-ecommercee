'use client';

import { cn } from '@/lib/utils';
import { BodySm } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { Separator } from '@/shared/components/ui/separator';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/shared/components/ui/sheet';
import { ArrowDownNarrowWide, XIcon } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const sortOptions = [
  { label: 'بر اساس حروف الفبا', value: 'asc' },
  { label: 'بر اساس حروف الفبا از اخر', value: 'desc' },
  { label: 'قیمت از کم به زیاد', value: 'price-asc' },
  { label: 'قیمت از زیاد به کم', value: 'price-desc' },
  { label: 'جدیدترین', value: 'newest' },
  { label: 'قدیمی ترین', value: 'oldest' },
  { label: 'محبوب‌ترین', value: 'most-popular' },
] as const;

export default function SortSheet() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeSort = searchParams.get('sort');

  function handleSort(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', value);
    router.push(`${pathname}?${params.toString()}`);
  }
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="border-neutral-11">
          <ArrowDownNarrowWide className="text-neutral-11" />
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" showCloseButton={false}>
        <div className="col-flex gap-4">
          <SheetHeader className="flex-row justify-between">
            <BodySm>مرتب سازی بر اساس</BodySm>
            <SheetClose>
              <XIcon className="text-neutral-11" />
            </SheetClose>
          </SheetHeader>
          <Separator />
          <main className="col-flex">
            {sortOptions.map(({ label, value }) => (
                <SheetClose key={value} asChild>
              <Button
                key={value}
                onClick={() => handleSort(value)}
                className={cn(
                  'text-right p-2!',
                  activeSort === value && 'bg-neutral-3 font-semibold',
                )}
                variant="ghost"
                >
                {label}
              </Button>
                  </SheetClose>
            ))}
          </main>
        </div>
      </SheetContent>
    </Sheet>
  );
}
