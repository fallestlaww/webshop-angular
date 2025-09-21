import { Product } from "./product.model";

export interface Order {
  id: number;
  totalPrice: number;
  createdAt: string;
  items: OrderItem[];
  user?: User;
}

export interface OrderItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface CreateOrderRequest {
  items: CreateOrderItemRequest[];
}

export interface CreateOrderItemRequest {
  productId: number;
  quantity: number;
}

