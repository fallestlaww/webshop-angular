import { createReducer, on } from '@ngrx/store';
import { Order } from '../../models/order.model';
import * as OrderActions from '../actions/order.actions';

export interface OrderState {
  orders: Order[];
  loading: boolean;
  error: string | null;
}

export const initialState: OrderState = {
  orders: [],
  loading: false,
  error: null
};

export const orderReducer = createReducer(
  initialState,
  on(OrderActions.createOrder, (state: OrderState) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(OrderActions.createOrderSuccess, (state: OrderState, { order }: { order: Order }) => ({
    ...state,
    orders: [...state.orders, order],
    loading: false,
    error: null
  })),
  on(OrderActions.createOrderFailure, (state: OrderState, { error }: { error: string }) => ({
    ...state,
    loading: false,
    error
  })),
  on(OrderActions.loadOrders, (state: OrderState) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(OrderActions.loadOrdersSuccess, (state: OrderState, { orders }: { orders: Order[] }) => ({
    ...state,
    orders,
    loading: false,
    error: null
  })),
  on(OrderActions.loadOrdersFailure, (state: OrderState, { error }: { error: string }) => ({
    ...state,
    loading: false,
    error
  }))
);
