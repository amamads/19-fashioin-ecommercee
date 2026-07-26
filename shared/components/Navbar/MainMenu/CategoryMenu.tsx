'use client';
import paths from '@/shared/paths';
import {
  selectProductCategories,
  useCategoriesStore,
} from '@/shared/stores/categories.store';
import { selectCloseMenus, useNavbarStore } from '@/shared/stores/navbar.store';
import { useRouter } from 'next/navigation';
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
        {categories.map(({ name, subCategories, order, id, slug }) => (
          <AccordionItem value={name} key={id}>
            <AccordionTrigger>{name}</AccordionTrigger>
            <AccordionContent className="grid justify-start">
              {subCategories.map(({ name: subName, slug: subSlug }) => (
                <Button
                  onClick={btnOnClick.bind(null, subSlug)}
                  variant="ghost"
                  className="w-full px-4"
                  key={slug}
                >
                  {subName}
                </Button>
              ))}
              <Button
                onClick={btnOnClick.bind(null, slug)}
                variant="ghost"
                className="w-full px-4"
                key={slug}
              >
                کل
              </Button>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
