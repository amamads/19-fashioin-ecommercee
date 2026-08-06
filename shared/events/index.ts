import { selectSetUserIsLoggedIn, useCartStore } from '../stores/cart.store';

export function onUserAuthenticated() {
  useCartStore.getState().setUserIsLoggedIn(true);
}
