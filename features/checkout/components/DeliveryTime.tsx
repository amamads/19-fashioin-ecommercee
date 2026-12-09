'use client';

import { useFormContext } from 'react-hook-form';
import { H5 } from "@/shared/components/atoms/Typography";
import { FieldError } from "@/shared/components/ui/field";

export default function DeliveryTime() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="col-flex gap-4">
      <H5>انتخاب زمان ارسال</H5>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <label className="absolute right-4 -top-2.5 bg-background px-1 text-xs text-neutral-10">
            تاریخ تحویل
          </label>
          <input
            type="date"
            {...register('deliveryDate', { valueAsDate: true })}
            className="w-full rounded-md border border-neutral-3 p-4 text-sm"
          />
          {errors.deliveryDate && (
            <FieldError errors={[errors.deliveryDate]} />
          )}
        </div>
        <div className="relative">
          <label className="absolute right-4 -top-2.5 bg-background px-1 text-xs text-neutral-10">
            بازه زمانی
          </label>
          <select
            {...register('deliveryTimeSlot')}
            className="w-full rounded-md border border-neutral-3 p-4 text-sm"
            defaultValue=""
          >
            <option value="" disabled>
              انتخاب کنید
            </option>
            <option value="9-12">ساعت ۹ تا ۱۲</option>
            <option value="12-15">ساعت ۱۲ تا ۱۵</option>
            <option value="15-18">ساعت ۱۵ تا ۱۸</option>
          </select>
          {errors.deliveryTimeSlot && (
            <FieldError errors={[errors.deliveryTimeSlot]} />
          )}
        </div>
      </div>
    </div>
  );
}
