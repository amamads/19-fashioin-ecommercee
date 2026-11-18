'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/shared/components/ui/breadcrumb';
import paths from '@/shared/paths';

export default function StoreBreadcrumb() {
  return (
    <Breadcrumb className="py-3 pr-5 bg-neutral-1">
      <BreadcrumbList className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1">
        <BreadcrumbItem>
          <BreadcrumbLink href={paths.home}>صفحه اصلی</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>فروشگاه</BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
