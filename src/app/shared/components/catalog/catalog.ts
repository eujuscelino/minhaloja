import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCard } from '../product-card/product-card';
import { Product } from '../../models/product';
import { ProductService } from '../../../core/services/productservice';
import { CartService } from '../../../core/services/cartservice';
import { AuthService } from '../../../core/services/authservice';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, ProductCard, RouterModule],
  templateUrl: './catalog.html',
  styleUrls: ['./catalog.scss'],
})
export class Catalog implements OnInit {
  products = signal<Product[]>([]);
  productService = inject(ProductService);
  cartService = inject(CartService);
  auth = inject(AuthService);
  router = inject(Router);

  ngOnInit() {
    this.load();
  }

  load() {
    this.productService.getAll().subscribe((list) => this.products.set(list));
  }

  onAdd(product: Product) {
    this.cartService.addToCart(product).subscribe(() => {
      // could show snackbar, here we just reload
    });
  }

  onEdit(product: Product) {
    this.router.navigate([`/admin/product/${product.id}`]);
    console.log (`/admin/product/${product.id}`)
    
  }

  onRemove(product: Product) {
    if (!confirm(`Remover "${product.title}"?`)) return;
    this.productService.delete(product.id!).subscribe(() => this.load());
  }

  isAdmin() {
    return this.auth.isAdmin();
  }
}
