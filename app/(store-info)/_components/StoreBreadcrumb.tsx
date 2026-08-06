'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/shared/components/ui/breadcrumb';
import paths from '@/shared/paths';
import { useParams, usePathname } from 'next/navigation';

export default function StoreBreadcrumb() {
  const params = useParams();
  const pathsname = usePathname();
  console.log(pathsname, 'yahohohohoho', params);
  return (
    <Breadcrumb className="py-3 pr-5 bg-neutral-1">
      <BreadcrumbList className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1">
        <BreadcrumbItem>
          <BreadcrumbLink href={paths.home}>صفحه اصلی</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>دسته بندی محصولات</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>لباس مجلسی</BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>لباس مجلس میدی </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
