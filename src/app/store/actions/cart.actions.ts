import { createAction, props } from '@ngrx/store';
import { Product } from '../../models/product.model';

export const addToCart = createAction(
  'Add to Cart',
  props<{ product: Product; quantity?: number }>()
);

export const removeFromCart = createAction(
  'Remove from Cart',
  props<{ productId: number }>()
);

export const updateCartItemQuantity = createAction(
  'Update Item Quantity',
  props<{ productId: number; quantity: number }>()
);

export const clearCart = createAction('Clear Cart');

export const returnToStock = createAction(
  'Return to Stock',
  props<{ productId: number; quantity: number }>()
);

export const removeFromCartAndReturnStock = createAction(
  'Remove From Cart and Return Stock',
  props<{ productId: number }>()
);
