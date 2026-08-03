import { DeliveryMethod } from '@/generated/prisma/enums';
import { z } from 'zod';

export const orderSchema = z.object({
  deliveryMethod: z.nativeEnum(DeliveryMethod),

  addressId: z.string().min(1, 'انتخاب آدرس الزامی است'),

  deliveryDate: z.date({
    message: 'تاریخ تحویل را انتخاب کنید',
  }),

  deliveryTimeSlot: z.string().min(1, 'بازه زمانی تحویل را انتخاب کنید'),

  note: z.string().optional(),
});

export type OrderSchemaType = z.infer<typeof orderSchema>;

export const orderFromDefaultValues: OrderSchemaType = {
  deliveryMethod: 'IN_PERSON',
  addressId: '',
  deliveryDate: new Date(),
  deliveryTimeSlot: '',
  note: '',
};
