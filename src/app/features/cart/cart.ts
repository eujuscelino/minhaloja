import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../core/services/cartservice';
import { Product } from '../../shared/models/product';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, MatListModule, MatButtonModule, MatIconModule, RouterModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.scss']
})
export class Cart implements OnInit {
  cartService = inject(CartService);
  private router = inject(Router);

  ngOnInit() { this.cartService.getCart().subscribe(); }

  increase(item: Product) {
    this.cartService.updateQuantity(item.id!, (item.quantity ?? 0) + 1).subscribe();
  }

  decrease(item: Product) {
    this.cartService.updateQuantity(item.id!, (item.quantity ?? 0) - 1).subscribe();
  }

  remove(item: Product) {
    this.cartService.removeFromCart(item.id!).subscribe();
  }

  checkout() {
    this.router.navigate(['/checkout']);
  }

 get total() {
  return this.cartService.cart().reduce((sum, i) => sum + (i.price * i.quantity), 0);
}

}
