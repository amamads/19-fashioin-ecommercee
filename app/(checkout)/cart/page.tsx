'use client';
import { fetchCartItemsAction } from '@/actions/cart.action';
import CartPaymentDetails from '@/features/checkout/components/CartPaymentDetails';
import PorchasedProduct from '@/features/checkout/components/PorchasedProduct';
import SharedCheckoutHead from '@/features/checkout/components/SharedCheckoutHead';
import Stepper from '@/features/checkout/components/Stepper';
import { selectCartItems, useCartStore } from '@/shared/stores/cart.store';
import {
  CartItemWithVariantDetails,
  ProductsVariantDetails,
} from '@/shared/types/db';
import { useEffect, useState } from 'react';

export default function CartPage() {
  const storeCartItems = useCartStore(selectCartItems);
  const [dbCartItems, setDbCartItems] = useState<ProductsVariantDetails[]>([]);

  const variantsIds = storeCartItems.map((i) => i.variantId);
  const variantIdsKey = variantsIds.join(',');

  useEffect(() => {
    let cancelled = false;
    
    fetchCartItemsAction(storeCartItems.map((s) => s.variantId)).then((res) => {
      if (!cancelled) setDbCartItems(res);
    });

    return () => {
      cancelled = true;
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variantIdsKey]);

  const cartItems: CartItemWithVariantDetails[] =
    variantsIds.length === 0
      ? []
      : dbCartItems.map((variant) => {
          const storeItem = storeCartItems.find(
            (s) => s.variantId === variant.id,
          );
          return {
            ...variant,
            quantity: storeItem?.quantity ?? 0,
          };
        });

  return (
    <div className="space-y-4">
      <SharedCheckoutHead title="سبد خرید" inCart />
      <Stepper step={1} />
      <PorchasedProduct cartItems={cartItems} />
      <CartPaymentDetails cartItems={cartItems} />
    </div>
  );
}
