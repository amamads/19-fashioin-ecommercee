'use client';
import { getCategoriesWithSubs } from '@/actions/category.action';
import paths from '@/shared/paths';
import {
  selectProductCategories,
  selectSetProductCategories,
  useCategoriesStore,
} from '@/shared/stores/categories.store';
import { selectCloseMenus, useNavbarStore } from '@/shared/stores/navbar.store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../ui/accordion';
import { Button } from '../../ui/button';

export default function CategoryMenu() {
  const router = useRouter();
  const closeMenus = useNavbarStore(selectCloseMenus);
  const categories = useCategoriesStore(selectProductCategories);
  const setCategories = useCategoriesStore(selectSetProductCategories);

  useEffect(() => {
    if (categories.length === 0) {
      setCategories(getCategoriesWithSubs).catch(() => {});
    }
  }, [categories.length, setCategories]);

  function btnOnClick(slug: string) {
    router.push(paths.store.productsCategoryShow(slug));
    closeMenus();
  }

  return (
    <div className="col-flex">
      <Accordion type="single" collapsible>
        <Button
          variant="outline"
          className="mb-5"
          onClick={() => {
            router.push(paths.store.products);
            closeMenus();
          }}
        >
          همه محصولات
        </Button>
        {categories.length === 0 && (
          <p className="py-4 text-center text-sm text-neutral-9">
            در حال بارگذاری...
          </p>
        )}
        {categories.map(({ name, subCategories, id, slug }) => (
          <AccordionItem value={name} key={id}>
            <AccordionTrigger>{name}</AccordionTrigger>
            <AccordionContent className="grid justify-start">
              {subCategories.map(({ name: subName, slug: subSlug, id: subId }) => (
                <Button
                  onClick={btnOnClick.bind(null, subSlug)}
                  variant="ghost"
                  className="w-full justify-start px-4"
                  key={subId}
                >
                  {subName}
                </Button>
              ))}
              <Button
                onClick={btnOnClick.bind(null, slug)}
                variant="ghost"
                className="w-full justify-start px-4"
                key={`all-${id}`}
              >
                همه {name}
              </Button>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
