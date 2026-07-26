import { Minus, PlusIcon, ShoppingCart, Trash } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import {
  useCartStore,
  selectAddToCart,
  selectDecrease,
} from '../stores/cart.store';
import { BodySm } from './atoms/Typography';

export default function ProductBtn({ variantId }: { variantId: string }) {
  const addToCartItem = useCartStore(selectAddToCart);
  const decreaseItemQuantity = useCartStore(selectDecrease);

  const currentItem = useCartStore((state) =>
    state.items?.find((item) => item.variantId === variantId),
  );

  const isItemInCart = currentItem && currentItem?.quantity > 0;

  return (
    <div className="flex items-center gap-4">
      <Button
        type="button"
        onClick={() => addToCartItem({ quantity: 1, variantId })}
        variant={!isItemInCart ? 'default' : 'outline'}
        className={!isItemInCart ? undefined : 'size-10!'}
        size={!isItemInCart ? undefined : 'icon'}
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
  );
}
