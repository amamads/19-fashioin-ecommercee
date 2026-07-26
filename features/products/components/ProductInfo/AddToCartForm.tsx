'use client';
import ProductBtn from '@/shared/components/ProductBtn';
import { ProductWithRelations } from '@/shared/types/db';
import { useState } from 'react';
import VariantSelector from './VariantSelector';

export default function AddToCartForm({
  variants,
}: {
  variants: ProductWithRelations['variants'];
}) {
  const [variantId, setVariantId] = useState(variants[0].id);
  
  return (
    <div className="col-flex gap-4">
      <div>
        <VariantSelector
          variants={variants}
          selectedVariantId={variantId}
          onChange={setVariantId}
        />
      </div>

      <ProductBtn variantId={variantId} />
    </div>
  );
}
