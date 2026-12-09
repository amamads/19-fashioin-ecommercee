'use client';

import paths from '@/shared/paths';
import {
  selectCategoriesMenuOpen,
  selectCloseMenus,
  selectMainMenuOpen,
  selectToggleCategoriesMenuOpen,
  useNavbarStore,
} from '@/shared/stores/navbar.store';
import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { BodyXs } from '../../atoms/Typography';
import { Button } from '../../ui/button';
import { Separator } from '../../ui/separator';
import CollapsibleMenu from '../CollapsibleMenu';
import CategoryMenu from './CategoryMenu';

type MenuItem = {
  title: string;
  href: string;
  type: 'link' | 'categories';
};

const items: MenuItem[] = [
  {
    title: 'صفحه اصلی',
    href: paths.home,
    type: 'link',
  },
  {
    title: 'دسته‌بندی‌ها',
    href: paths.store.products,
    type: 'categories',
  },
  {
    title: 'تخفیف‌دارها',
    href: `${paths.store.products}?discounted=1`,
    type: 'link',
  },
  {
    title: 'درباره ما',
    href: paths.info.about,
    type: 'link',
  },
];

export default function MainMenu() {
  const mainMenuOpen = useNavbarStore(selectMainMenuOpen);
  const closeMenus = useNavbarStore(selectCloseMenus);
  const categoriesMenuOpen = useNavbarStore(selectCategoriesMenuOpen);
  const toggleCategoriesMenuOpen = useNavbarStore(
    selectToggleCategoriesMenuOpen,
  );
  const router = useRouter();

  function btnOnClick(item: MenuItem) {
    if (item.type === 'categories') {
      toggleCategoriesMenuOpen(true);
      return;
    }
    router.push(item.href);
    closeMenus();
  }

  useEffect(() => {
    if (!mainMenuOpen) toggleCategoriesMenuOpen(false);
  }, [mainMenuOpen, toggleCategoriesMenuOpen]);

  return (
    <CollapsibleMenu open={mainMenuOpen}>
      {categoriesMenuOpen ? (
        <CategoryMenu />
      ) : (
        <div className="col-flex">
          {items.map((item) => (
            <React.Fragment key={item.title}>
              <Button
                className="w-full flex justify-between py-4"
                variant="ghost"
                onClick={() => btnOnClick(item)}
              >
                <BodyXs className="text-neutral-13">{item.title}</BodyXs>
                <ChevronLeft className="size-5 text-neutral-10" />
              </Button>
              <Separator className="last:hidden " />
            </React.Fragment>
          ))}
        </div>
      )}
    </CollapsibleMenu>
  );
}
