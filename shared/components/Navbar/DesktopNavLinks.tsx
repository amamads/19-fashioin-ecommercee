'use client';

import { getCategoriesWithSubs } from '@/actions/category.action';
import { cn } from '@/lib/utils';
import paths from '@/shared/paths';
import {
  selectProductCategories,
  selectSetProductCategories,
  useCategoriesStore,
} from '@/shared/stores/categories.store';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type NavItem =
  | { title: string; href: string; kind: 'link' }
  | { title: string; href: string; kind: 'categories' };

const navItems: NavItem[] = [
  { title: 'صفحه اصلی', href: paths.home, kind: 'link' },
  { title: 'دسته‌بندی‌ها', href: paths.store.products, kind: 'categories' },
  { title: 'تخفیف‌دارها', href: `${paths.store.products}?discounted=1`, kind: 'link' },
  { title: 'درباره ما', href: paths.info.about, kind: 'link' },
];

export default function DesktopNavLinks() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const categories = useCategoriesStore(selectProductCategories);
  const setCategories = useCategoriesStore(selectSetProductCategories);
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const discountedActive =
    pathname === paths.store.products && searchParams.get('discounted') === '1';

  useEffect(() => {
    if (categories.length === 0) {
      setCategories(getCategoriesWithSubs).catch(() => {});
    }
  }, [categories.length, setCategories]);

  useEffect(() => {
    setOpen(false);
  }, [pathname, searchParams]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  };

  const isActive = (href: string) => {
    if (href === paths.home) return pathname === href;
    if (href.includes('?')) {
      const [path, query] = href.split('?');
      const params = new URLSearchParams(query);
      if (pathname !== path) return false;
      return Array.from(params.entries()).every(
        ([k, v]) => searchParams.get(k) === v,
      );
    }
    // "دسته‌بندی‌ها" points to /products but we don't want it active on discounted view
    if (href === paths.store.products && discountedActive) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="hidden flex-1 items-center justify-center px-6 md:flex">
      <nav
        aria-label="منوی اصلی"
        className="flex items-center gap-1 rounded-full border border-neutral-4/60 bg-neutral-2/70 px-2 py-1.5 backdrop-blur-[2px]"
      >
        {navItems.map((item) => {
          if (item.kind === 'categories') {
            return (
              <div
                key={item.title}
                ref={wrapRef}
                className="relative"
                onMouseEnter={openMenu}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  aria-expanded={open}
                  aria-haspopup="menu"
                  className={cn(
                    'group inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-neutral-11 transition-all duration-200 ease-out',
                    'hover:bg-white hover:text-primary-shade-2 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04)]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30',
                    open &&
                      'bg-white text-primary-shade-2 shadow-[0_1px_2px_rgba(0,0,0,0.04)]',
                  )}
                >
                  <span>{item.title}</span>
                  <ChevronDown
                    className={cn(
                      'size-4 text-neutral-9 transition-transform duration-200 ease-out',
                      'group-hover:text-primary-shade-2',
                      open && 'rotate-180 text-primary-shade-2',
                    )}
                    aria-hidden="true"
                  />
                </button>

                <div
                  role="menu"
                  aria-label="دسته‌بندی‌ها"
                  className={cn(
                    'absolute top-full right-1/2 z-50 mt-3 w-[min(560px,calc(100vw-3rem))] translate-x-1/2 origin-top rounded-2xl border border-neutral-4/80 bg-white p-5 shadow-[0_12px_40px_-12px_rgba(15,15,20,0.18)] transition-all duration-200 ease-out',
                    open
                      ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                      : 'pointer-events-none -translate-y-1 scale-[0.98] opacity-0',
                  )}
                  onMouseEnter={openMenu}
                  onMouseLeave={scheduleClose}
                >
                  <div className="mb-4 flex items-center justify-between border-b border-neutral-4 pb-3">
                    <span className="text-sm font-medium text-neutral-12">
                      دسته‌بندی محصولات
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        router.push(paths.store.products);
                        setOpen(false);
                      }}
                      className="rounded-sm text-xs font-medium text-primary transition-colors duration-200 hover:text-primary-shade-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    >
                      مشاهده همه
                    </button>
                  </div>

                  {categories.length === 0 ? (
                    <p className="py-6 text-center text-sm text-neutral-9">
                      در حال بارگذاری...
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                      {categories.map((cat) => (
                        <div key={cat.id} className="min-w-0">
                          <button
                            type="button"
                            onClick={() => {
                              router.push(paths.store.productsCategoryShow(cat.slug));
                              setOpen(false);
                            }}
                            className="rounded-sm text-sm font-medium text-neutral-12 transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                          >
                            {cat.name}
                          </button>
                          {cat.subCategories.length > 0 && (
                            <ul className="mt-2.5 space-y-1.5">
                              {cat.subCategories.map((sub) => (
                                <li key={sub.id}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      router.push(
                                        paths.store.productsCategoryShow(sub.slug),
                                      );
                                      setOpen(false);
                                    }}
                                    className="rounded-sm text-[13px] leading-6 text-neutral-10 transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                                  >
                                    {sub.name}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          }

          const active = isActive(item.href);
          return (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                'inline-flex h-10 items-center rounded-full px-4 text-[13px] font-medium text-neutral-11 transition-all duration-200 ease-out',
                'hover:bg-white hover:text-primary-shade-2 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04)]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30',
                active &&
                  'bg-white text-primary-shade-2 shadow-[0_1px_2px_rgba(0,0,0,0.04)]',
              )}
            >
              {item.title}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
