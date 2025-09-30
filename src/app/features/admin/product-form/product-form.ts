import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ProductService } from '../../../core/services/productservice';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Product } from '../../../shared/models/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.scss']
})
export class ProductForm implements OnInit {
  product = signal<Product>({
    title: '',
    description: '',
    createdAt: new Date().toISOString(),
    price: 0,
    quantity: 0,
    imageUrl: ''
  });

  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  preview = '';

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.productService.getById(+id).subscribe(p => {
       
        this.product.set(p);
        this.preview = p.imageUrl;
      });
    }
  }

  submit() {
    const p = this.product();
    if (p.id) {
      this.productService.update(p).subscribe(() => this.router.navigate(['/catalog']));
    } else {
      this.productService.create({ ...p, createdAt: new Date().toISOString() }).subscribe(() => this.router.navigate(['/catalog']));
    }
  }

  onFileChange(ev: Event) {
    const target = ev.target as HTMLInputElement;
    const file = target.files && target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.preview = e.target.result;
      this.product.update(curr => ({ ...curr, imageUrl: this.preview }));
    };
    reader.readAsDataURL(file);
  }
}
