import { ChevronLeft } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/components/ui/breadcrumb';
import { Caption } from '@/shared/components/atoms/Typography';

type Crumb = { label: string; href?: string };

export function PageBreadcrumb({ items }: { items: Crumb[] }) {
  return (
    <div className="bg-neutral-1">
      <Breadcrumb className="mx-auto max-w-6xl px-5 py-3">
        <BreadcrumbList className="gap-1">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <span key={item.label} className="contents">
                <BreadcrumbItem>
                  {last || !item.href ? (
                    <BreadcrumbPage className="text-neutral-11">
                      <Caption as="span">{item.label}</Caption>
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink
                      href={item.href}
                      className="text-neutral-7 hover:text-neutral-11"
                    >
                      <Caption as="span">{item.label}</Caption>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!last && (
                  <BreadcrumbSeparator className="text-neutral-7">
                    <ChevronLeft className="size-4" />
                  </BreadcrumbSeparator>
                )}
              </span>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
