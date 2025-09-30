import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { AuthService } from './core/services/authservice';
import { CartService } from './core/services/cartservice';
import { Header } from "./shared/components/header/header";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatButtonModule, MatIconModule, MatBadgeModule, Header],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  private auth = inject(AuthService);
  private cartService = inject(CartService);

  // signal para reatividade no template
  cartCount = signal(0);

  authService = this.auth; // exposição para template

  constructor() {
    this.refreshCartCount();
  }

  refreshCartCount() {
    this.cartService.getCart().subscribe(items => this.cartCount.set(items.length));
  }

  logout() {
    this.auth.logout();
  }
}
