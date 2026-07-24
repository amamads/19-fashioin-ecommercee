import { z } from 'zod';

export const productFiltersSchema = z.object({
  clothingType: z
    .array(z.string())
    .default([]),

  colors: z
    .array(z.string())
    .default([]),

  sizes: z
    .array(z.string())
    .default([]),

  fabricMaterial: z
    .array(z.string())
    .default([]),

  bodyShape: z
    .array(z.string())
    .default([]),

  clothingDesign: z
    .array(z.string())
    .default([]),

  minPrice: z.coerce
    .number({ message: 'قیمت باید عدد باشد' })
    .min(0, 'قیمت نمی‌تواند منفی باشد')
    .optional(),

  maxPrice: z.coerce
    .number({ message: 'قیمت باید عدد باشد' })
    .min(0, 'قیمت نمی‌تواند منفی باشد')
    .optional(),
})
  .refine(
    (data) => {
      if (data.minPrice !== undefined && data.maxPrice !== undefined) {
        return data.minPrice <= data.maxPrice;
      }
      return true;
    },
    {
      message: 'حداقل قیمت نمی‌تواند بیشتر از حداکثر قیمت باشد',
      path: ['minPrice'],
    },
  );

export type ProductFiltersSchemaType = z.input<typeof productFiltersSchema>;
