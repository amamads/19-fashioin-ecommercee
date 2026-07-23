import { z } from 'zod';

export const cartItemSchema = z.object({
  variantId: z
    .string({
      error: 'شناسه محصول نامعتبر است.',
    })
    .trim()
    .min(1, 'شناسه محصول نامعتبر است.'),

  quantity: z.number(),
  // quantity: z.coerce
  //   .number({
  //     error: "تعداد نامعتبر است.",
  //   })
  //   .int("تعداد باید یک عدد صحیح باشد.")
  //   .min(1, "حداقل تعداد ۱ است.")
  //   .max(100, "حداکثر تعداد مجاز ۱۰۰ عدد است."),
});

export type CartItemSchemaType = z.infer<typeof cartItemSchema>;
