'use client';
import { BodySm } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import {
  selectAddToCart,
  selectDecrease,
  useCartStore,
} from '@/shared/stores/cart.store';
import { ProductWithRelations } from '@/shared/types/db';
import { Minus, PlusIcon, ShoppingCart, Trash } from 'lucide-react';
import { useState } from 'react';
import VariantSelector from './VariantSelector';

export default function AddToCartForm({
  variants,
}: {
  variants: ProductWithRelations['variants'];
}) {
  const addToCartItem = useCartStore(selectAddToCart);
  const decreaseItemQuantity = useCartStore(selectDecrease);

  const [variantId, setVariantId] = useState(variants[0].id);

  const currentItem = useCartStore((state) =>
    state.items?.find((item) => item.variantId === variantId),
  );

  const isItemInCart = currentItem && currentItem?.quantity > 0;

  return (
    <div className="col-flex gap-4">
      <div>
        <VariantSelector
          variants={variants}
          selectedVariantId={variantId}
          onChange={setVariantId}
        />
      </div>

      <div className="flex items-center gap-4">
        <Button
          type="button"
          onClick={() => addToCartItem({ quantity: 1, variantId })}
          variant={!isItemInCart ? 'default' : 'outline'}
          className={!isItemInCart ? undefined : 'size-10!'}
          size={!isItemInCart ? undefined : 'icon'}
          // {...incrementBtnAttrs}
        >
          {!isItemInCart ? (
            <>
              <ShoppingCart className="size-5" />
              <span>افزودن به سبد خرید</span>
            </>
          ) : (
            <PlusIcon />
          )}
        </Button>

        {isItemInCart && (
          <>
            <BodySm>{currentItem?.quantity}</BodySm>

            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-10!"
              onClick={() => decreaseItemQuantity(variantId)}
            >
              {currentItem?.quantity === 1 ? <Trash /> : <Minus />}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
