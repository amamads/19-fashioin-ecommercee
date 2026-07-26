'use client';

import { Color } from '@/generated/prisma/client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/components/ui/accordion';
import { Button } from '@/shared/components/ui/button';
import { Separator } from '@/shared/components/ui/separator';
import { SheetClose } from '@/shared/components/ui/sheet';
import {
  productFiltersSchema,
  ProductFiltersSchemaType,
} from '@/shared/schemas/productFiltersSchema.schema';
import { AttributesWithValues } from '@/shared/types/db';
import { zodResolver } from '@hookform/resolvers/zod';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import FilterCheckboxGroupWithLabel from './FilterCheckboxGroupWithLabel';
import FilterColorGroup from './FilterColorGroup';
import FilterSizeGroup from './FilterSizeGroup';
import PriceRange from './PriceRange';

export default function ProductFiltersForm({
  colors,
  attributes,
}: {
  colors: Color[];
  attributes: AttributesWithValues[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectAttribute = (slug: string) =>
    attributes.find((attr) => attr.slug === slug);

  const { control, reset, handleSubmit, setValue } =
    useForm<ProductFiltersSchemaType>({
      resolver: zodResolver(productFiltersSchema),
      defaultValues: {
        clothingType: [],
        colors: [],
        sizes: [],
        fabricMaterial: [],
        bodyShape: [],
        clothingDesign: [],
        minPrice: undefined,
        maxPrice: undefined,
      },
    });

  const minPrice = useWatch({ control, name: 'minPrice' }) as number;
  const maxPrice = useWatch({ control, name: 'maxPrice' }) as number;

  const fields = [
    {
      title: 'رنگ بندی',
      content: (
        <Controller
          name="colors"
          control={control}
          render={({ field: { value, onChange } }) => (
            <FilterColorGroup
              colors={colors}
              value={value}
              onChange={onChange}
            />
          )}
        />
      ),
    },
    {
      title: 'سایز بندی',
      content: (
        <Controller
          name="sizes"
          control={control}
          render={({ field: { value, onChange } }) => (
            <FilterSizeGroup value={value} onChange={onChange} />
          )}
        />
      ),
    },
    {
      title: 'جنس پارچه',
      content: (
        <Controller
          name="fabricMaterial"
          control={control}
          render={({ field: { value, onChange } }) => (
            <FilterCheckboxGroupWithLabel
              attribute={selectAttribute('material')}
              value={value}
              onChange={onChange}
            />
          )}
        />
      ),
    },
    {
      title: 'فرم بدن',
      content: (
        <Controller
          name="bodyShape"
          control={control}
          render={({ field: { value, onChange } }) => (
            <FilterCheckboxGroupWithLabel
              attribute={selectAttribute('body-shape')}
              value={value}
              onChange={onChange}
            />
          )}
        />
      ),
    },
    {
      title: 'طرح لباس',
      content: (
        <Controller
          name="clothingDesign"
          control={control}
          render={({ field: { value, onChange } }) => (
            <FilterCheckboxGroupWithLabel
              attribute={selectAttribute('pattern')}
              value={value}
              onChange={onChange}
            />
          )}
        />
      ),
    },
    {
      title: 'قیمت',
      content: (
        <PriceRange
          minPrice={minPrice}
          maxPrice={maxPrice}
          onMinPriceChange={(val) => setValue('minPrice', val)}
          onMaxPriceChange={(val) => setValue('maxPrice', val)}
        />
      ),
    },
  ];

  function submitFormFn(data: ProductFiltersSchemaType) {
    const params = new URLSearchParams(searchParams.toString());

    const arrayFilters = [
      { key: 'colors', values: data.colors },
      { key: 'sizes', values: data.sizes },
      { key: 'fabricMaterial', values: data.fabricMaterial },
      { key: 'bodyShape', values: data.bodyShape },
      { key: 'clothingDesign', values: data.clothingDesign },
      { key: 'clothingType', values: data.clothingType },
    ];

    arrayFilters.forEach(({ key, values }) => {
      if (values && values.length > 0) {
        params.set(key, values.join(','));
      } else {
        params.delete(key);
      }
    });

    if (data.minPrice !== undefined && data.minPrice !== null) {
      params.set('minPrice', data.minPrice.toString());
    } else {
      params.delete('minPrice');
    }

    if (data.maxPrice !== undefined && data.maxPrice !== null) {
      params.set('maxPrice', data.maxPrice.toString());
    } else {
      params.delete('maxPrice');
    }

    router.push(`${pathname}?${params.toString()}`);
  }

  function handleReset() {
    reset();

    const params = new URLSearchParams(searchParams.toString());
    const filterKeys = [
      'colors',
      'sizes',
      'fabricMaterial',
      'bodyShape',
      'clothingDesign',
      'clothingType',
      'minPrice',
      'maxPrice',
    ];

    filterKeys.forEach((key) => params.delete(key));
    router.push(`${pathname}?${params.toString()}`);
  }

  useEffect(() => {
    const getArrayParam = (key: string) => {
      const val = searchParams.get(key);
      return val ? val.split(',') : [];
    };

    const getNumberParam = (key: string) => {
      const val = searchParams.get(key);
      return val ? Number(val) : undefined;
    };

    reset({
      colors: getArrayParam('colors'),
      sizes: getArrayParam('sizes'),
      fabricMaterial: getArrayParam('fabricMaterial'),
      bodyShape: getArrayParam('bodyShape'),
      clothingDesign: getArrayParam('clothingDesign'),
      clothingType: getArrayParam('clothingType'),
      minPrice: getNumberParam('minPrice'),
      maxPrice: getNumberParam('maxPrice'),
    });
  }, [searchParams, reset]);

  return (
    <form onSubmit={handleSubmit(submitFormFn)}>
      <Accordion type="multiple" className="flex-1">
        {fields.map(({ title, content }) => (
          <React.Fragment key={title}>
            <AccordionItem value={title} key={title}>
              <AccordionTrigger className="pb-4 pt-6">{title}</AccordionTrigger>
              <AccordionContent className="max-h-screen!">
                {content}
              </AccordionContent>
            </AccordionItem>
            <Separator className="invisible last:visible" />
          </React.Fragment>
        ))}
      </Accordion>
      <footer className="flex gap-4">
        <SheetClose asChild>
          <Button
            className="flex-1"
            variant="outline"
            type="button"
            onClick={handleReset}
          >
            حذف فیلتر ها
          </Button>
        </SheetClose>
        <SheetClose asChild>
          <Button className="flex-1" type="submit">
            اعمال کنید
          </Button>
        </SheetClose>
      </footer>
    </form>
  );
}
