import { createReducer, on } from '@ngrx/store';
import { CartState, CartItem } from '../../models/cart.model';
import * as CartActions from '../actions/cart.actions';

export const initialState: CartState = {
  items: [],
  totalPrice: 0,
  totalItems: 0
};

export const cartReducer = createReducer(
  initialState,
  on(CartActions.addToCart, (state: CartState, { product, quantity = 1 }) => {
    const existingItem = state.items.find(item => item.product.id === product.id);

    if (existingItem) {
      const updatedItems = state.items.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
      return calculateTotals({ ...state, items: updatedItems });
    } else {
      const newItem: CartItem = { product, quantity };
      return calculateTotals({ ...state, items: [...state.items, newItem] });
    }
  }),

  on(CartActions.removeFromCart, (state: CartState, { productId }: { productId: number }) => {
    const updatedItems = state.items.filter(item => item.product.id !== productId);
    return calculateTotals({ ...state, items: updatedItems });
  }),
  on(CartActions.updateCartItemQuantity, (state: CartState, { productId, quantity }: { productId: number; quantity: number }) => {
    if (quantity <= 0) {
      const updatedItems = state.items.filter(item => item.product.id !== productId);
      return calculateTotals({ ...state, items: updatedItems });
    }

    const updatedItems = state.items.map(item =>
      item.product.id === productId
        ? { ...item, quantity }
        : item
    );
    return calculateTotals({ ...state, items: updatedItems });
  }),
  on(CartActions.removeFromCart, (state: CartState, { productId }) => {
    const itemToRemove = state.items.find(item => item.product.id === productId);
    const updatedItems = state.items.filter(item => item.product.id !== productId);

    return calculateTotals({ ...state, items: updatedItems });
  }),

  on(CartActions.returnToStock, (state: CartState, { productId, quantity }) => {
    return state;
  }),
  on(CartActions.clearCart, (state: CartState) => ({
    ...state,
    items: [],
    totalPrice: 0,
    totalItems: 0
  }))
);

function calculateTotals(state: CartState): CartState {
  const totalPrice = state.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    ...state,
    totalPrice: Math.round(totalPrice * 100) / 100,
    totalItems
  };
}


