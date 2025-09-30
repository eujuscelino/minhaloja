import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../shared/models/product';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
  private API_URL = 'http://localhost:3000/cart';

  cart = signal<Product[]>([]);
  cartCount = signal<number>(0);

  getCart(): Observable<Product[]> {
    return this.http.get<Product[]>(this.API_URL).pipe(
      tap(items => {
        this.cart.set(items);
        this.updateCartCount();
      })
    );
  }

  addToCart(product: Product): Observable<Product> {
    const existing = this.cart().find(p => p.id === product.id);
    if (existing) {
      return this.updateQuantity(existing.id!, existing.quantity! + 1);
    } else {
      const item = { ...product, quantity: 1 };
      return this.http.post<Product>(this.API_URL, item).pipe(
        tap(() => this.getCart().subscribe())
      );
    }
  }

  removeFromCart(productId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${productId}`).pipe(
      tap(() => this.getCart().subscribe())
    );
  }

  updateQuantity(productId: number, quantity: number): Observable<Product> {
    if (quantity <= 0) {
      return this.removeFromCart(productId) as unknown as Observable<Product>;
    }
    return this.http.patch<Product>(`${this.API_URL}/${productId}`, { quantity }).pipe(
      tap(() => this.getCart().subscribe())
    );
  }

  private updateCartCount() {
    const count = this.cart().reduce((sum, i) => sum + (i.quantity ?? 1), 0);
    this.cartCount.set(count);
  }
}
