import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../shared/models/product';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private url = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> { return this.http.get<Product[]>(this.url); }
  getById(id: number): Observable<Product> { return this.http.get<Product>(`${this.url}/${id}`); }
  create(product: Product) { return this.http.post<Product>(this.url, product); }
  update(product: Product) { return this.http.put<Product>(`${this.url}/${product.id}`, product); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
