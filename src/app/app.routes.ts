import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './core/services/authservice';

// Guard de autenticação
function authGuard() {
  const auth = inject(AuthService);
  if (auth.isLoggedIn()) return true;
  return '/auth/login';
}

// Guard de admin
function adminGuard() {
  const auth = inject(AuthService);
  if (auth.isAdmin()) return true;
  return '/catalog';
}

export const routes: Routes = [

    {
    path: '',
    redirectTo: 'catalog',
    pathMatch: 'full'
  },
  {
    path: 'catalog',
    loadComponent: () => import('./shared/components/catalog/catalog').then(m => m.Catalog)
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart').then(m => m.Cart),

  },
  {
    path: 'checkout',
    loadComponent: () => import('./features/checkout/checkout').then(m => m.Checkout),
    canActivate: [authGuard]
  },
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.Register)
  },
  {
    path: 'admin/product/:id',
    loadComponent: () => import('./features/admin/product-form/product-form').then(m => m.ProductForm),
    canActivate: [authGuard, adminGuard]
  },
   {
    path: 'admin/product',
    loadComponent: () => import('./features/admin/product-form/product-form').then(m => m.ProductForm),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: '**',
    redirectTo: 'catalog'
  }
];
