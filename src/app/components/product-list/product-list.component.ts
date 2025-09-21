import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../store/app.state';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductModalComponent } from '../product-modal/product-modal.component';
import * as ProductActions from '../../store/actions/product.actions';
import * as CartActions from '../../store/actions/cart.actions';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent, ProductModalComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products$: Observable<Product[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  searchResults$: Observable<Product[]>;
  selectedProduct$: Observable<Product | null>;
  editMode$: Observable<boolean>;
  updating$: Observable<boolean>;

  products: Product[] = [];
  searchResults: Product[] = [];
  loading = false;
  error: string | null = null;
  searchTerm = '';
  selectedProduct: Product | null = null;
  isModalOpen = false;
  editMode = false;
  updating = false;

  constructor(private store: Store<AppState>) {
    this.products$ = this.store.select(state => state.products.products);
    this.loading$ = this.store.select(state => state.products.loading);
    this.error$ = this.store.select(state => state.products.error);
    this.searchResults$ = this.store.select(state => state.products.searchResults);
    this.selectedProduct$ = this.store.select(state => state.products.selectedProduct);
    this.editMode$ = this.store.select(state => state.products.editMode);
    this.updating$ = this.store.select(state => state.products.updating);
  }

  ngOnInit() {
    this.store.dispatch(ProductActions.loadProducts());

    this.products$.subscribe(products => {
      this.products = products;
    });

    this.searchResults$.subscribe(results => {
      this.searchResults = results;
    });

    this.loading$.subscribe(loading => {
      this.loading = loading;
    });

    this.error$.subscribe(error => {
      this.error = error;
    });

    this.selectedProduct$.subscribe(product => {
      this.selectedProduct = product;
    });

    this.editMode$.subscribe(editMode => {
      this.editMode = editMode;
    });

    this.updating$.subscribe(updating => {
      this.updating = updating;
    });

    this.store.select(state => state.products).subscribe(productState => {
      if (productState.selectedProduct && !this.isModalOpen && productState.editMode) {
        this.isModalOpen = true;
      }
    });
  }

  onSearch() {
    if (this.searchTerm.trim()) {
      this.store.dispatch(ProductActions.searchProducts({ name: this.searchTerm }));
    } else {
      this.searchResults = [];
    }
  }

  onClearSearch() {
    this.searchTerm = '';
    this.searchResults = [];
  }

  onAddToCart(product: Product) {
    this.store.dispatch(CartActions.addToCart({ product }));
  }

  onViewDetails(product: Product) {
    this.store.dispatch(ProductActions.loadProduct({ id: product.id }));
    this.isModalOpen = true;
  }

  onCloseModal() {
    this.isModalOpen = false;
    this.store.dispatch(ProductActions.clearSelectedProduct());
    this.store.dispatch(ProductActions.setEditMode({ editMode: false }));
  }

  onAddToCartFromModal(event: { product: Product; quantity: number }) {
    this.store.dispatch(CartActions.addToCart({
      product: event.product,
      quantity: event.quantity
    }));
  }

  createNewProduct() {
    const newProduct: Omit<Product, 'id'> = {
      name: 'New product',
      description: 'Description',
      price: 0,
      stock: 0
    };

    this.store.dispatch(ProductActions.createProduct({ product: newProduct }));
    this.isModalOpen = true;
  }


  onUpdateProduct(event: { id: number; product: Partial<Product> }) {
    this.store.dispatch(ProductActions.updateProduct({
      id: event.id,
      product: event.product
    }));
  }

  onDeleteProduct(id: number) {
    this.store.dispatch(ProductActions.deleteProduct({ id }));
    this.onCloseModal();
  }

  onToggleEditMode(editMode: boolean) {
    this.store.dispatch(ProductActions.setEditMode({ editMode }));
  }

  getDisplayProducts(): Product[] {
    return this.searchResults.length > 0 ? this.searchResults : this.products;
  }
}
