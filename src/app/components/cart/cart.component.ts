import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../store/app.state';
import { CartState, CartItem } from '../../models/cart.model';
import * as CartActions from '../../store/actions/cart.actions';
import * as OrderActions from '../../store/actions/order.actions';
import * as ProductActions from '../../store/actions/product.actions';
import { CreateOrderRequest } from '../../models/order.model';
import { OrderSuccessComponent } from '../order-success/order-success.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, OrderSuccessComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cart$: Observable<CartState>;
  cartItems: CartItem[] = [];
  totalPrice = 0;
  totalItems = 0;
  showSuccessMessage = false;
  lastOrderId: number | null = null;

  constructor(private store: Store<AppState>) {
    this.cart$ = this.store.select(state => state.cart);
  }

  ngOnInit() {
    this.cart$.subscribe(cart => {
      this.cartItems = cart.items;
      this.totalPrice = cart.totalPrice;
      this.totalItems = cart.totalItems;
    });

    this.store.select(state => state.orders.orders).subscribe(orders => {
      if (orders.length > 0 && this.cartItems.length === 0) {
        this.lastOrderId = orders[orders.length - 1].id;
        this.showSuccessMessage = true;
      }
    });
  }

  updateQuantity(productId: number, quantity: number) {
    this.store.dispatch(CartActions.updateCartItemQuantity({ productId, quantity }));
  }

  removeItem(productId: number) {
    const itemToRemove = this.cartItems.find(item => item.product.id === productId);

    if (itemToRemove) {
      this.store.dispatch(ProductActions.updateProduct({
        id: productId,
        product: {
          stock: itemToRemove.product.stock + itemToRemove.quantity
        }
      }));

      this.store.dispatch(CartActions.removeFromCart({ productId }));
    }
  }

  clearCart() {
    this.cartItems.forEach(item => {
      this.store.dispatch(ProductActions.updateProduct({
        id: item.product.id,
        product: {
          stock: item.product.stock + item.quantity
        }
      }));
    });

    this.store.dispatch(CartActions.clearCart());
  }

  checkout() {
    if (this.cartItems.length === 0) return;

    const orderRequest: CreateOrderRequest = {
      items: this.cartItems.map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      }))
    };

    this.store.dispatch(OrderActions.createOrder({ order: orderRequest }));
  }

  hideSuccessMessage() {
    this.showSuccessMessage = false;
    this.lastOrderId = null;
  }
}
