import {
  addToCartAction,
  decreaseItemQuantityAction,
  fetchCartItemsAction,
  getCartAction,
  syncCartAction,
} from '@/actions/cart.action';
import { toast } from 'sonner';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StoreCartItemType } from '../types/store';
import {
  CartItemWithVariantDetails,
  ProductsVariantDetails,
} from '../types/db';
import { deleteCartItems } from '@/db/mutations/cart.mutation';

type CartStoreState = {
  items: StoreCartItemType[];
  dbCartItems: ProductsVariantDetails[];
  mergedCartItems: CartItemWithVariantDetails[];
  postPrice: number;

  userIsLoggedIn: boolean;

  setUserIsLoggedIn: (bool: boolean) => void;

  fetchCartDetails: () => Promise<void>;

  addToCart: (item: StoreCartItemType) => Promise<void>;
  decrease: (variantId: string) => Promise<void>;

  syncCartWithServer: () => Promise<void>;
  fetchServerCart: () => Promise<void>;

  clearStoreCart: () => void;
};

export const useCartStore = create<CartStoreState>()(
  persist(
    (set, get) => ({
      items: [],
      dbCartItems: [],
      mergedCartItems: [],
      postPrice: 75_000,
      userIsLoggedIn: false,

      setUserIsLoggedIn: (bool) => {
        set({ userIsLoggedIn: bool });
      },

      fetchCartDetails: async () => {
        const variantIds = get().items.map((i) => i.variantId);

        if (variantIds.length === 0) {
          set({ dbCartItems: [], mergedCartItems: [] });
          return;
        }

        try {
          const result = await fetchCartItemsAction(variantIds);
          const items = get().items;

          const merged = result.map((variant) => {
            const storeItem = items.find((i) => i.variantId === variant.id);
            return {
              ...variant,
              quantity: storeItem?.quantity ?? 0,
            };
          });

          set({ dbCartItems: result, mergedCartItems: merged }); // ✅ هر دو رو یه‌جا ست کن
        } catch {
          toast.error('خطا در دریافت اطلاعات سبد خرید');
        }
      },

      addToCart: async (item) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.variantId === item.variantId,
          );

          if (existing) {
            return {
              items: state.items.map((i) =>
                i.variantId === item.variantId
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i,
              ),
            };
          }

          return {
            items: [...state.items, item],
          };
        });

        get().fetchCartDetails();

        const { userIsLoggedIn } = get();
        if (!userIsLoggedIn) return;

        const result = await addToCartAction({
          variantId: item.variantId,
          quantity: item.quantity,
        });

        if (!result.success) {
          toast.error(result.message);
        } else {
          toast.success('محصول با موفقیت به سبد خرید اضافه شد');
        }
      },

      decrease: async (variantId) => {
        const previousItems = get().items;

        set((state) => ({
          items: state.items
            .map((item) =>
              item.variantId === variantId
                ? { ...item, quantity: item.quantity - 1 }
                : item,
            )
            .filter((item) => item.quantity > 0),
        }));

        get().fetchCartDetails();

        const { userIsLoggedIn } = get();
        if (!userIsLoggedIn) return;

        const result = await decreaseItemQuantityAction(variantId);

        if (!result.success) {
          set({ items: previousItems });
          get().fetchCartDetails();
          toast.error(result.message || 'خطا در به‌روزرسانی سبد خرید');
        } else {
          toast.success('سبد خرید به‌روزرسانی شد');
        }
      },

      syncCartWithServer: async () => {
        try {
          const localItems = get().items;
          if (!localItems) return;

          const { success, data, message } = await syncCartAction(localItems);

          if (!success || !data?.items) {
            throw new Error(message || 'خطا در همگام‌سازی سبد خرید');
          }

          set({
            items: data.items.map(({ quantity, variantId }) => ({
              quantity,
              variantId,
            })),
          });

          get().fetchCartDetails();
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : 'خطایی رخ داد';
          toast.error(errorMessage);
        }
      },

      fetchServerCart: async () => {
        try {
          const result = await getCartAction();

          if (!result.success || !result.data?.items) {
            throw new Error(result.message || 'خطا در دریافت سبد خرید از سرور');
          }

          set({
            items: result.data.items.map(({ quantity, variantId }) => ({
              quantity,
              variantId,
            })),
          });

          get().fetchCartDetails();
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : 'خطایی رخ داد';
          toast.error(errorMessage);
        }
      },

      clearStoreCart: async () => {
        set({ items: [], dbCartItems: [], mergedCartItems: [] });

        const { userIsLoggedIn } = get();
        if (!userIsLoggedIn) return;

        await deleteCartItems();
      },
    }),
    {
      name: 'cart-store',
      partialize: (s) => ({ items: s.items }),
    },
  ),
);

export const selectCartItems = (s: CartStoreState) => s.items;
export const selectDbCartItems = (s: CartStoreState) => s.dbCartItems;
export const selectFetchCartDetails = (s: CartStoreState) => s.fetchCartDetails;
export const selectCartPostPrice = (s: CartStoreState) => s.postPrice;

export const selectMergedCartItems = (s: CartStoreState) => s.mergedCartItems;

export const selectSetUserIsLoggedIn = (s: CartStoreState) =>
  s.setUserIsLoggedIn;
export const selectSyncCartWithServer = (s: CartStoreState) =>
  s.syncCartWithServer;
export const selectFetchServerCart = (s: CartStoreState) => s.fetchServerCart;
export const selectAddToCart = (s: CartStoreState) => s.addToCart;
export const selectDecrease = (s: CartStoreState) => s.decrease;
export const selectClearStoreCart = (s: CartStoreState) => s.clearStoreCart;

export const selectItemsQuantityCount = (s: CartStoreState) =>
  s.mergedCartItems.reduce((total, current) => total + current.quantity, 0);
export const selectItemsSumPrice = (s: CartStoreState) =>
  s.mergedCartItems.reduce(
    (total, current) => total + current.product.price * current.quantity,
    0,
  );
export const selectItemsSumDiscountPrice = (s: CartStoreState) =>
  s.mergedCartItems.reduce((total, { product, quantity }) => {
    if (product.comparePrice && product.comparePrice > product.price) {
      return total + (product.comparePrice - product.price) * quantity;
    }
    return total;
  }, 0);
export const selectCartFinalPrice = (s: CartStoreState) =>
  s.mergedCartItems.reduce(
    (total, current) => total + current.product.price * current.quantity,
    0,
  ) + s.postPrice;
