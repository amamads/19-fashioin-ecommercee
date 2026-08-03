'use client';

import { useFormContext } from 'react-hook-form';
import { H5 } from "@/shared/components/atoms/Typography";
import { Textarea } from "@/shared/components/ui/textarea";
import { FieldError } from "@/shared/components/ui/field";

export default function OrderNote() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <H5>{"توضیحات سفارش (اختیاری)"}</H5>
      <Textarea {...register('note')} placeholder="توضیحات سفارش" className="p-4 min-h-36.5" />
      {errors.note && (
        <FieldError errors={[errors.note]} />
      )}
    </div>
  );
}
