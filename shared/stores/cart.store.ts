import {
  addToCartAction,
  decreaseItemQuantityAction,
  getCartAction,
  syncCartAction,
} from '@/actions/cart.action';
import { toast } from 'sonner';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StoreCartItemType } from '../types/store';

type CartStoreState = {
  items: StoreCartItemType[];
  userIsLoggedIn: boolean;
  setUserIsLoggedIn: (bool: boolean) => void;

  syncCartWithServer: () => Promise<void>;
  fetchServerCart: () => Promise<void>;

  addToCart: (item: StoreCartItemType) => Promise<void>;
  decrease: (variantId: string) => Promise<void>;

  clearStoreCart: () => void;
};

export const useCartStore = create<CartStoreState>()(
  persist(
    (set, get) => ({
      items: [],
      userIsLoggedIn: false,

      setUserIsLoggedIn: (bool) => {
        set({ userIsLoggedIn: bool });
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

        const { userIsLoggedIn } = get();
        if (!userIsLoggedIn) return;

        const result = await decreaseItemQuantityAction(variantId);

        if (!result.success) {
          set({ items: previousItems });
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
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : 'خطایی رخ داد';
          toast.error(errorMessage);
        }
      },

      clearStoreCart: () => set({ items: [] }),
    }),
    {
      name: 'cart-store',
      partialize: (s) => ({ items: s.items }),
    },
  ),
);

export const selectCartItems = (s: CartStoreState) => s.items;
export const selectSetUserIsLoggedIn = (s: CartStoreState) =>
  s.setUserIsLoggedIn;

export const selectSyncCartWithServer = (s: CartStoreState) =>
  s.syncCartWithServer;
export const selectFetchServerCart = (s: CartStoreState) => s.fetchServerCart;

export const selectAddToCart = (s: CartStoreState) => s.addToCart;
export const selectDecrease = (s: CartStoreState) => s.decrease;
export const selectClearStoreCart = (s: CartStoreState) => s.clearStoreCart;
