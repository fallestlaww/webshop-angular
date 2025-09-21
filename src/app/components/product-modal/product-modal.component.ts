import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-modal.component.html',
  styleUrl: './product-modal.component.css'
})
export class ProductModalComponent implements OnChanges {
  @Input() product: Product | null = null;
  @Input() isOpen = false;
  @Input() editMode = false;
  @Input() updating = false;
  @Input() isEditing = false;

  @Output() close = new EventEmitter<void>();
  @Output() addToCart = new EventEmitter<{ product: Product; quantity: number }>();
  @Output() updateProduct = new EventEmitter<{ id: number; product: Partial<Product> }>();
  @Output() deleteProduct = new EventEmitter<number>();
  @Output() toggleEditMode = new EventEmitter<boolean>();

  quantity = 1;
  editedName = '';
  editedDescription = '';
  editedPrice = 0;
  editedStock = 0;

  ngOnChanges() {
    if (this.product) {
      this.quantity = 1;
      this.resetEditFields();
    }
  }

  onClose() {
    this.close.emit();
  }

  onAddToCart() {
    if (this.product && this.quantity > 0 && this.quantity <= this.product.stock) {
      this.addToCart.emit({ product: this.product, quantity: this.quantity });
      this.onClose();
    }
  }

  onToggleEditMode() {
    this.toggleEditMode.emit(!this.editMode);
  }

  onSaveChanges() {
    if (!this.product || !this.isFormValid()) return;

    const updatedFields: Partial<Product> = {
      name: this.editedName.trim(),
      description: this.editedDescription.trim(),
      price: Number(this.editedPrice),
      stock: Number(this.editedStock)
    };

    this.updateProduct.emit({
      id: this.product.id,
      product: updatedFields
    });
  }

  onDeleteProduct() {
    if (!this.product) return;

    if (confirm(`Ви впевнені, що хочете видалити "${this.product.name}"?`)) {
      this.deleteProduct.emit(this.product.id);
    }
  }

  onCancelEdit() {
    this.resetEditFields();
    this.toggleEditMode.emit(false);
  }

  private resetEditFields() {
    if (this.product) {
      this.editedName = this.product.name || '';
      this.editedDescription = this.product.description || '';
      this.editedPrice = Number(this.product.price) || 0;
      this.editedStock = Number(this.product.stock) || 0;
    }
  }

  onBackdropClick(event: Event) {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  isFormValid(): boolean {
    return this.editedName.trim().length > 0 &&
      this.editedPrice > 0 &&
      this.editedStock >= 0 &&
      !isNaN(this.editedPrice) &&
      !isNaN(this.editedStock);
  }

  hasChanges(): boolean {
    if (!this.product) return false;

    return this.editedName !== this.product.name ||
      this.editedDescription !== (this.product.description || '') ||
      this.editedPrice !== this.product.price ||
      this.editedStock !== this.product.stock;
  }

  decreaseQuantity() {
    this.quantity = Math.max(1, this.quantity - 1);
  }

  increaseQuantity() {
    if (this.product) {
      this.quantity = Math.min(this.product.stock, this.quantity + 1);
    }
  }

  validateQuantity() {
    if (this.product && this.quantity > this.product.stock) {
      this.quantity = this.product.stock;
    }
    if (this.quantity < 1) {
      this.quantity = 1;
    }
  }
}
