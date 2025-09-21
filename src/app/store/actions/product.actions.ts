import { createAction, props } from '@ngrx/store';
import { Product } from '../../models/product.model';

export const loadProducts = createAction('Load Products');
export const loadProductsSuccess = createAction(
  ' Load Products Success',
  props<{ products: Product[] }>()
);
export const loadProductsFailure = createAction(
  'Load Products Failure',
  props<{ error: string }>()
);

export const loadProduct = createAction(
  'Load Product',
  props<{ id: number }>()
);
export const loadProductSuccess = createAction(
  'Load Product Success',
  props<{ product: Product }>()
);
export const loadProductFailure = createAction(
  'Load Product Failure',
  props<{ error: string }>()
);

export const searchProducts = createAction(
  'Search Products',
  props<{ name: string }>()
);
export const searchProductsSuccess = createAction(
  'Search Products Success',
  props<{ products: Product[] }>()
);
export const searchProductsFailure = createAction(
  'Search Products Failure',
  props<{ error: string }>()
);

export const clearSelectedProduct = createAction('lear Selected Product');

export const updateProduct = createAction(
  'Update Product',
  props<{ id: number; product: Partial<Product> }>()
);
export const updateProductSuccess = createAction(
  'Update Product Success',
  props<{ product: Product }>()
);
export const updateProductFailure = createAction(
  'Update Product Failure',
  props<{ error: string }>()
);

export const createProduct = createAction(
  'Create Product',
  props<{ product: Omit<Product, 'id'> }>()
);
export const createProductSuccess = createAction(
  'Create Product Success',
  props<{ product: Product }>()
);
export const createProductFailure = createAction(
  'Create Product Failure',
  props<{ error: string }>()
);

export const deleteProduct = createAction(
  'Delete Product',
  props<{ id: number }>()
);
export const deleteProductSuccess = createAction(
  'Delete Product Success',
  props<{ id: number }>()
);
export const deleteProductFailure = createAction(
  'Delete Product Failure',
  props<{ error: string }>()
);

export const setEditMode = createAction(
  'Set Edit Mode',
  props<{ editMode: boolean }>()
);

