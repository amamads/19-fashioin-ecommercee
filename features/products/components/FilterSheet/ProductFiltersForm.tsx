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
import {
  productFiltersSchema,
  ProductFiltersSchemaType,
} from '@/shared/schemas/productFiltersSchema.schema';
import { AttributesWithValues } from '@/shared/types/db';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import FilterCheckboxGroupWithLabel from './FilterCheckboxGroupWithLabel';
import FilterColorGroup from './FilterColorGroup';
import PriceRange from './PriceRange';
import FilterSizeGroup from './FilterSizeGroup';

export default function ProductFiltersForm({
  colors,
  attributes,
}: {
  colors: Color[];
  attributes: AttributesWithValues[];
}) {
  
  const selectAttribute = (slug: string) =>
    attributes.find((attr) => attr.slug === slug);

  const { control, handleSubmit, setValue } = useForm<ProductFiltersSchemaType>(
    {
      resolver: zodResolver(productFiltersSchema),
      defaultValues: {
        clothingType: [],
        colors: [],
        sizes: [],
        fabricMaterial: [],
        bodyShape: [],
        clothingDesign: [],
        minPrice: 0,
        maxPrice: 2_000_000,
      },
    },
  );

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
    console.log('success', data);
  }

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
        <Button className="flex-1" variant="outline">
          حذف فیلتر ها
        </Button>
        <Button className="flex-1" type="submit">
          اعمال کنید
        </Button>
      </footer>
    </form>
  );
}
