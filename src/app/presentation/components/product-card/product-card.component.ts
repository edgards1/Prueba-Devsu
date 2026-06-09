import { Component, input, output } from '@angular/core';
import { FinancialProduct } from '../../../domain/entities/financial-product.entity';
import { DropdownMenuComponent } from '../dropdown-menu/dropdown-menu.component';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [DropdownMenuComponent],
  template: `
    <article class="product-card">
      <div class="product-card__logo-wrapper">
        @if (product().logo) {
          <img
            class="product-card__logo"
            [src]="product().logo"
            [alt]="product().name"
            loading="lazy"
            (error)="onImageError($event)"
          />
        } @else {
          <div class="product-card__logo-placeholder">{{ product().name.charAt(0) }}</div>
        }
      </div>
      <div class="product-card__info">
        <h3 class="product-card__name">{{ product().name }}</h3>
        <p class="product-card__id">ID: {{ product().id }}</p>
      </div>
      <div class="product-card__actions">
        <app-dropdown-menu
          (edit)="edit.emit()"
          (delete)="delete.emit()"
        />
      </div>
    </article>
  `,
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  readonly product = input.required<FinancialProduct>();
  readonly edit = output<void>();
  readonly delete = output<void>();

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
  }
}
