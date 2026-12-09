'use client';

import { DiscountCalculation } from '@/lib/utils';
import { Caption, CaptionSm } from '@/shared/components/atoms/Typography';
import ColoredSquare from '@/shared/components/ColoredSquare';
import ProductBtn from '@/shared/components/ProductBtn';
import { Badge } from '@/shared/components/ui/badge';
import { Separator } from '@/shared/components/ui/separator';
import {
  selectMergedCartItems,
  useCartStore,
} from '@/shared/stores/cart.store';
import Image from 'next/image';
import React from 'react';

export default function PorchasedProduct() {
  const cartItems = useCartStore(selectMergedCartItems);

  if (!cartItems) return <div>صبر کنید</div>;
  return (
    <main className="space-y-4">
      {cartItems.map((variant) => {
        const { product, id, size, color } = variant;
        const {
          comparePrice,
          price,
          name,
          images: [image],
        } = product;
        return (
          <React.Fragment key={id}>
            <div className="flex gap-3 sm:gap-4" key={id}>
              <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-md bg-neutral-2 sm:h-32 sm:w-24">
                <Image
                  src={image.url}
                  alt={image.alt ?? 'cart item'}
                  className="object-cover"
                  fill
                  sizes="96px"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                <div className="space-y-2">
                  <Caption className="font-semibold">{name}</Caption>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    <CaptionSm>سایز: {size}</CaptionSm>
                    <CaptionSm className="flex items-center gap-2">
                      <span>رنگ:</span>
                      <ColoredSquare hex={color.hex} />
                    </CaptionSm>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="space-y-1">
                    {comparePrice && (
                      <div className="flex items-center gap-1">
                        <CaptionSm className="line-through">
                          {comparePrice.toLocaleString('fa-IR')}
                        </CaptionSm>
                        <Badge>
                          {DiscountCalculation(price, comparePrice)}%
                        </Badge>
                      </div>
                    )}
                    <Caption>
                      <span>{price.toLocaleString('fa-IR')}</span>{' '}
                      <span>تومان</span>
                    </Caption>
                  </div>
                  <ProductBtn variantId={id} />
                </div>
              </div>
            </div>
            <Separator className="last:hidden" />
          </React.Fragment>
        );
      })}
    </main>
  );
}
