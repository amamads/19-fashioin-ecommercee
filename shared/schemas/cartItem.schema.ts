import { Size } from "@/generated/prisma/enums";
import z from "zod";


// export const cartItemSchema = z.object({
//     colorId: z.string("لطفاً رنگ مورد نظر خود را انتخاب کنید.").min(1, "انتخاب رنگ الزامی است."),
//     size: z
//         .string("لطفاً سایز مورد نظر خود را انتخاب کنید.")
//         .min(1, "لطفاً سایز مورد نظر خود را انتخاب کنید.")
//         .refine(
//             (val) => Object.values(Size).includes(val as Size),
//             { message: "سایز انتخاب شده معتبر نمی‌باشد." }
//         )
// });
export const cartItemSchema = z.object({
    variantId: z.string(),
    quantity: z.number().min(1)
});

export type CartItemSchemaType = z.infer<typeof cartItemSchema>;