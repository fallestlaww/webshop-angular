import { ProductState } from './reducers/product.reducer';
import { CartState } from '../models/cart.model';
import { OrderState } from './reducers/order.reducer';

export interface AppState {
  products: ProductState;
  cart: CartState;
  orders: OrderState;
}

