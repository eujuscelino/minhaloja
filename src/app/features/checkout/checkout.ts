import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CartService } from '../../core/services/cartservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.scss']
})
export class Checkout {
  cardName = '';
  cardNumber = '';
  expiry = '';
  cvv = '';

  private cartService = inject(CartService);
  private router = inject(Router);

  submit() {
    // Simula pagamento e limpa carrinho (no json-server você pode remover todos itens)
    // Aqui apenas redireciona e mostra mensagem simples
    alert('Pagamento simulado realizado com sucesso!');
    this.router.navigate(['/catalog']);
  }
}
