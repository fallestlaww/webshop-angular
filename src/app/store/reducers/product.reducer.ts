import { createReducer, on } from '@ngrx/store';
import { Product } from '../../models/product.model';
import * as ProductActions from '../actions/product.actions';
import * as CartActions from '../actions/cart.actions';
import {CartItem} from '../../models/cart.model';

export interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  error: string | null;
  searchResults: Product[];
  editMode: boolean;
  updating: boolean;
  cartItems: CartItem[];
}

export const initialState: ProductState = {
  products: [],
  selectedProduct: null,
  loading: false,
  error: null,
  searchResults: [],
  editMode: false,
  updating: false,
  cartItems: []
};

export const productReducer = createReducer(
  initialState,

  on(ProductActions.loadProducts, (state: ProductState) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ProductActions.loadProductsSuccess, (state: ProductState, { products }) => ({
    ...state,
    products,
    loading: false,
    error: null
  })),
  on(ProductActions.loadProductsFailure, (state: ProductState, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ProductActions.loadProduct, (state: ProductState) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ProductActions.loadProductSuccess, (state: ProductState, { product }) => ({
    ...state,
    selectedProduct: product,
    loading: false,
    error: null,
    products: state.products.map(p => p.id === product.id ? product : p),
    searchResults: state.searchResults.map(p => p.id === product.id ? product : p)
  })),
  on(ProductActions.loadProductFailure, (state: ProductState, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ProductActions.searchProducts, (state: ProductState) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ProductActions.searchProductsSuccess, (state: ProductState, { products }) => ({
    ...state,
    searchResults: products,
    loading: false,
    error: null
  })),
  on(ProductActions.searchProductsFailure, (state: ProductState, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ProductActions.clearSelectedProduct, (state: ProductState) => ({
    ...state,
    selectedProduct: null,
    editMode: false
  })),

  on(ProductActions.updateProduct, (state: ProductState) => ({
    ...state,
    updating: true,
    error: null
  })),
  on(ProductActions.updateProductSuccess, (state: ProductState, { product }) => ({
    ...state,
    selectedProduct: product,
    updating: false,
    editMode: false,
    error: null,
    products: state.products.map(p => p.id === product.id ? product : p),
    searchResults: state.searchResults.map(p => p.id === product.id ? product : p)
  })),
  on(ProductActions.updateProductFailure, (state: ProductState, { error }) => ({
    ...state,
    updating: false,
    error
  })),

  on(ProductActions.createProduct, (state: ProductState) => ({
    ...state,
    updating: true,
    error: null
  })),
  on(ProductActions.createProductSuccess, (state: ProductState, { product }) => ({
    ...state,
    products: [...state.products, product],
    selectedProduct: product,
    updating: false,
    editMode: false,
    error: null
  })),
  on(ProductActions.createProductFailure, (state: ProductState, { error }) => ({
    ...state,
    updating: false,
    error
  })),

  on(ProductActions.deleteProduct, (state: ProductState) => ({
    ...state,
    updating: true,
    error: null
  })),
  on(ProductActions.deleteProductSuccess, (state: ProductState, { id }) => ({
    ...state,
    products: state.products.filter(p => p.id !== id),
    searchResults: state.searchResults.filter(p => p.id !== id),
    selectedProduct: state.selectedProduct?.id === id ? null : state.selectedProduct,
    updating: false,
    editMode: false,
    error: null
  })),
  on(ProductActions.deleteProductFailure, (state: ProductState, { error }) => ({
    ...state,
    updating: false,
    error
  })),

  on(ProductActions.setEditMode, (state: ProductState, { editMode }) => ({
    ...state,
    editMode
  })),

  on(CartActions.addToCart, (state: ProductState, { product, quantity = 1 }) => {
    const updateProductStock = (p: Product) =>
      p.id === product.id
        ? { ...p, stock: Math.max(0, p.stock - quantity) }
        : p;

    return {
      ...state,
      products: state.products.map(updateProductStock),
      searchResults: state.searchResults.map(updateProductStock),
      selectedProduct: state.selectedProduct?.id === product.id
        ? updateProductStock(state.selectedProduct)
        : state.selectedProduct
    };
  }),
  on(CartActions.removeFromCart, (state: ProductState, { productId }) => {
    const itemToRemove = state.cartItems.find(item => item.product.id === productId);
    if (!itemToRemove) return state;

    const returnStock = (p: Product) =>
      p.id === productId
        ? { ...p, stock: p.stock + itemToRemove.quantity }
        : p;

    return {
      ...state,
      products: state.products.map(returnStock),
      searchResults: state.searchResults.map(returnStock),
      selectedProduct: state.selectedProduct?.id === productId
        ? returnStock(state.selectedProduct)
        : state.selectedProduct,
      cartItems: state.cartItems.filter(item => item.product.id !== productId)
    };
  }),

  on(CartActions.clearCart, (state: ProductState) => {
    const returnedProducts = state.products.map(product => {
      const cartItem = state.cartItems?.find(item => item.product.id === product.id);
      return cartItem ? { ...product, stock: product.stock + cartItem.quantity } : product;
    });

    const returnedSearchResults = state.searchResults.map(product => {
      const cartItem = state.cartItems?.find(item => item.product.id === product.id);
      return cartItem ? { ...product, stock: product.stock + cartItem.quantity } : product;
    });

    return {
      ...state,
      products: returnedProducts,
      searchResults: returnedSearchResults,
      selectedProduct: state.selectedProduct ? {
        ...state.selectedProduct,
        stock: state.selectedProduct.stock + (state.cartItems?.find(item => item.product.id === state.selectedProduct?.id)?.quantity || 0)
      } : state.selectedProduct
    };
  }),

  on(CartActions.updateCartItemQuantity, (state: ProductState, { productId, quantity }) => {
    const oldItem = state.cartItems?.find(item => item.product.id === productId);
    if (!oldItem) return state;

    const stockDifference = oldItem.quantity - quantity;
    if (stockDifference === 0) return state;

    const updateStock = (p: Product) =>
      p.id === productId
        ? { ...p, stock: p.stock + stockDifference }
        : p;

    return {
      ...state,
      products: state.products.map(updateStock),
      searchResults: state.searchResults.map(updateStock),
      selectedProduct: state.selectedProduct?.id === productId
        ? updateStock(state.selectedProduct)
        : state.selectedProduct
    };
  }),
  on(ProductActions.updateProductSuccess, (state: ProductState, { product }) => ({
    ...state,
    products: state.products.map(p => p.id === product.id ? product : p),
    searchResults: state.searchResults.map(p => p.id === product.id ? product : p),
    selectedProduct: state.selectedProduct?.id === product.id ? product : state.selectedProduct
  })),
);
