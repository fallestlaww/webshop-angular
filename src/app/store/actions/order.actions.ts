import { createAction, props } from '@ngrx/store';
import { Order, CreateOrderRequest } from '../../models/order.model';

export const createOrder = createAction(
  'Create Order',
  props<{ order: CreateOrderRequest }>()
);
export const createOrderSuccess = createAction(
  'Create Order Success',
  props<{ order: Order }>()
);
export const createOrderFailure = createAction(
  'Create Order Failure',
  props<{ error: string }>()
);

export const loadOrders = createAction('Load Orders');
export const loadOrdersSuccess = createAction(
  'Load Orders Success',
  props<{ orders: Order[] }>()
);
export const loadOrdersFailure = createAction(
  'Load Orders Failure',
  props<{ error: string }>()
);

