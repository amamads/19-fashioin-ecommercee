'use client';

import { cn } from '@/lib/utils';
import paths from '@/shared/paths';
import {
  selectCloseMenus,
  selectHiddenNavbar,
  selectMainMenuOpen,
  selectSearchMenuOpen,
  selectSetHiddenNavbar,
  selectToggleMainMenuOpen,
  selectToggleSearchMenuOpen,
  useNavbarStore,
} from '@/shared/stores/navbar.store';
import { MenuIcon, Search, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense, useEffect } from 'react';
import Logo from '../atoms/Logo';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import DesktopNavLinks from './DesktopNavLinks';
import MainMenu from './MainMenu';
import MenuBtn from './MenuBtn';
import SearchMenu from './SearchMenu';
import UserDropdown from './UserDropdown';

export default function Navbar() {
  const pathname = usePathname();
  const searchMenuOpen = useNavbarStore(selectSearchMenuOpen);
  const mainMenuOpen = useNavbarStore(selectMainMenuOpen);
  const hiddenNavbar = useNavbarStore(selectHiddenNavbar);
  const toggleMainMenuOpen = useNavbarStore(selectToggleMainMenuOpen);
  const closeMenus = useNavbarStore(selectCloseMenus);
  const toggleSearchMenuOpen = useNavbarStore(selectToggleSearchMenuOpen);
  const setHiddenNavbar = useNavbarStore(selectSetHiddenNavbar);

  useEffect(() => {
    closeMenus();
  }, [pathname, closeMenus]);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const current = window.scrollY;

      if (current > lastScrollY && current > 100) setHiddenNavbar(true);
      else setHiddenNavbar(false);

      lastScrollY = current;
    };

    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const iconBtnClass =
    'inline-flex size-10 items-center justify-center rounded-full text-neutral-11/80 transition-colors duration-200 hover:bg-neutral-3 hover:text-neutral-13 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

  return (
    <>
      <div
        className={cn(
          'sticky top-0 z-50 bg-background/95 backdrop-blur-[2px] transition-transform duration-300',
          hiddenNavbar ? '-translate-y-full' : 'translate-y-0',
        )}
      >
        <nav className="px-default relative z-20">
          <div className="flex min-h-[72px] items-center justify-between gap-4 md:min-h-[100px]">
            <div className="flex shrink-0 items-center">
              <Logo className="size-10 md:size-12" />
            </div>

            <Suspense fallback={<div className="hidden md:flex flex-1" />}>
              <DesktopNavLinks />
            </Suspense>

            <div className="flex shrink-0 items-center gap-0.5 md:gap-1">
              <UserDropdown className={iconBtnClass} iconClassName="size-[18px]" />

              <Button variant="ghost" size="none" asChild>
                <Link
                  href={paths.checkout.cart}
                  aria-label="سبد خرید"
                  className={iconBtnClass}
                >
                  <ShoppingCart className="size-[18px]" strokeWidth={1.8} />
                </Link>
              </Button>

              <MenuBtn
                open={searchMenuOpen}
                toggleOpen={toggleSearchMenuOpen}
                icon={Search}
                className={iconBtnClass}
                iconClassName="size-[18px]"
                ariaLabel="جستجو"
              />

              <div className="md:hidden">
                <MenuBtn
                  open={mainMenuOpen}
                  toggleOpen={toggleMainMenuOpen}
                  icon={MenuIcon}
                  className={iconBtnClass}
                  iconClassName="size-[18px]"
                  ariaLabel="منو"
                />
              </div>
            </div>
          </div>
        </nav>
        <Separator className="bg-neutral-4/70" />
        <div className="md:hidden">
          <MainMenu />
        </div>
        <SearchMenu />
      </div>
      {(mainMenuOpen || searchMenuOpen) && (
        <div
          onClick={closeMenus}
          className="fixed inset-0 z-40 bg-foreground/35 transition-opacity duration-300"
          aria-hidden="true"
        />
      )}
    </>
  );
}
