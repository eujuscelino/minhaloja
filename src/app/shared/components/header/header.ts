import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/authservice';
import { CartService } from '../../../core/services/cartservice';
import {  MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  authService = inject(AuthService);
  cartService = inject(CartService);

  lang = 'PT';

  language() {
    return this.lang;
  }

  toggleLanguage() {
    this.lang = this.lang === 'PT' ? 'EN' : 'PT';
  }

  logout() {
    this.authService.logout();
  }
}
