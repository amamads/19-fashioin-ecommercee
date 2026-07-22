'use client';
import { Button } from '@/shared/components/ui/button';
import { FieldError } from '@/shared/components/ui/field';
import {
  cartItemSchema,
  CartItemSchemaType,
} from '@/shared/schemas/cartItem.schema';
import { ProductWithRelations } from '@/shared/types/db';
import { zodResolver } from '@hookform/resolvers/zod';
import { ShoppingCart } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import SizesRadioGroup from './SizesRadioGroup';

export default function AddToCartForm({
  variants,
}: {
  variants: ProductWithRelations['variants'];
}) {
  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm<CartItemSchemaType>({
    resolver: zodResolver(cartItemSchema),
    defaultValues: {},
  });

  function formSubmitFn(data: CartItemSchemaType) {
    console.log(data);
  }
  return (
    <form className="col-flex gap-4" onSubmit={handleSubmit(formSubmitFn)}>
      {/* <Controller
        name="colorId"
        control={control}
        render={({ field, fieldState }) => (
          <div>
            <ColorsRadioGroup
              colors={colors}
              checkedId={field.value}
              onCheckedChange={field.onChange}
            />
            <FieldError errors={[fieldState.error]} />
          </div>
        )}
      /> */}
      <Controller
        name="size"
        control={control}
        render={({ field, fieldState }) => (
          <div>
            <SizesRadioGroup
              variants={variants}
              selectedVariantId={field.value}
              onChange={field.onChange}
            />
            <FieldError errors={[fieldState.error]} />
          </div>
        )}
      />

      <Button className="">
        <ShoppingCart className="size-5" />
        <span>افزودن به سبد خرید</span>
      </Button>
    </form>
  );
}
