import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import { environment } from '../../environments/environment.prod';
import { AppState } from './app.state';
import { productReducer } from './reducers/product.reducer';
import { cartReducer } from './reducers/cart.reducer';
import { orderReducer } from './reducers/order.reducer';

export const reducers: ActionReducerMap<AppState> = {
  products: productReducer,
  cart: cartReducer,
  orders: orderReducer
};

export const metaReducers: MetaReducer<AppState>[] = !environment.production ? [] : [];

