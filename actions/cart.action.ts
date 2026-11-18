'use server';

import {
  decreaseCartItemQuantity,
  getOrCreateCart,
  removeCartItem,
  syncCartWithDb,
  upsertCartItem,
} from '@/db/mutations/cart.mutation';
import {
  fetchCartItem,
  fetchCartItems
} from '@/db/queries/cart.query';
import { fetchProductsVariantByIdWithDetails } from '@/db/queries/productVariant.query';
import getAuth from '@/shared/services/auth.service';
import { StoreCartItemType } from '@/shared/types/store';

export async function addToCartAction({
  quantity,
  variantId,
}: StoreCartItemType) {
  try {
    const { user } = await getAuth();
    if (!user) {
      return {
        success: false,
        isGuest: true,
        message: 'ابتدا وارد حساب کاربری خود شوید.',
      };
    }

    const cart = await getOrCreateCart(user.id);

    await upsertCartItem({
      cartId: cart.id,
      quantity,
      variantId,
    });

    return { success: true };
  } catch {
    return { success: false, message: 'خطا در برقراری ارتباط با دیتابیس' };
  }
}

export async function decreaseItemQuantityAction(variantId: string) {
  try {
    const { user } = await getAuth();
    if (!user) {
      return {
        success: false,
        isGuest: true,
        message: 'ابتدا وارد حساب کاربری خود شوید.',
      };
    }

    const { id: cartId } = await getOrCreateCart(user.id);

    const existing = await fetchCartItem({ cartId, variantId });

    if (!existing)
      return {
        success: false,
        message: 'این محصول در سبد خرید وجود ندارد',
      };

    if (existing.quantity <= 1) await removeCartItem({ cartId, variantId });
    else await decreaseCartItemQuantity({ cartId, variantId });

    return { success: true };
  } catch {
    return { success: false, message: 'خطا در برقراری ارتباط با دیتابیس' };
  }
}

export async function syncCartAction(localItems: StoreCartItemType[]) {
  try {
    const { user } = await getAuth();

    if (!user) {
      return {
        success: false,
        message: 'کاربر احراز هویت نشده است',
      };
    }

    const cart = await getOrCreateCart(user.id);

    const syncedItems = await syncCartWithDb(cart.id, localItems);

    return {
      success: true,
      data: syncedItems,
      message: 'سبد خرید با موفقیت همگام‌سازی شد',
    };
  } catch (error) {
    console.error('Error in syncCartAction:', error);

    return {
      success: false,
      message: 'خطایی در همگام‌سازی سبد خرید رخ داد. لطفاً دوباره تلاش کنید.',
    };
  }
}

export async function getCartAction() {
  try {
    const { user } = await getAuth();

    if (!user) {
      return {
        success: false,
        message: 'کاربر احراز هویت نشده است',
      };
    }

    const { id: cartId } = await getOrCreateCart(user.id);

    const items = await fetchCartItems(cartId);

    return {
      success: true,
      data: { items },
      message: 'سبد خرید با موفقیت دریافت شد',
    };
  } catch (error) {
    console.error(
      'Error in getCartAction:',
      error instanceof Error ? error.message : error,
    );

    return {
      success: false,
      message: 'خطایی در دریافت سبد خرید رخ داد. لطفاً دوباره تلاش کنید.',
    };
  }
}

export async function fetchCartItemsAction(variantIds: string[]) {
  if (variantIds.length === 0) return [];
  return fetchProductsVariantByIdWithDetails(variantIds);
}
