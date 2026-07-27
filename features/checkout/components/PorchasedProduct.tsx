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
            <div className="flex gap-2" key={id}>
              <div className="relative w-22">
                <Image
                  src={image.url}
                  alt={image.alt ?? 'cart item'}
                  className="object-cover"
                  fill
                />
              </div>
              <div className="space-y-3.75 flex-1">
                <Caption className="font-semibold">{name}</Caption>
                <div className="flex gap-4">
                  <CaptionSm>سایز: {size}</CaptionSm>
                  <CaptionSm className="flex gap-2">
                    <span>رنگ:</span>
                    <ColoredSquare hex={color.hex} />
                  </CaptionSm>

                  <div className="flex justify-between w-full">
                    <div>
                      {comparePrice && (
                        <div className="space-x-1">
                          <CaptionSm>{comparePrice}</CaptionSm>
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
