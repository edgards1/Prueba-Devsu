import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { LoadingService } from '../../../core/utils/loading.service';
import { NotificationService } from '../../../core/utils/notification.service';
import { ConnectionService } from '../../../core/utils/connection.service';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { ConfirmModalComponent } from '../../components/confirm-modal/confirm-modal.component';
import { DropdownMenuComponent } from '../../components/dropdown-menu/dropdown-menu.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    SearchBarComponent,
    PaginationComponent,
    ConfirmModalComponent,
    DropdownMenuComponent,
  ],
  template: `
    <div class="page">
      <div class="page__header">
        <app-search-bar [(query)]="productService.searchQuery" />
        
        <button class="btn btn--primary" routerLink="/products/add" [disabled]="!connectionService.isOnline()" [title]="connectionService.isOnline() ? 'Agregar producto' : 'No hay conexión al backend'">
          Agregar
        </button>
        
      </div>

      <div class="table-area">
      @if (loadingService.loading()) {
        <div class="table-skeleton">
          <div class="table-skeleton__header">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
          @for (item of [1,2,3,4,5]; track item) {
            <div class="table-skeleton__row">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
          }
        </div>
      } @else if (productService.paginatedProducts().length === 0) {
        <div class="empty-state">
          <div class="empty-state__icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </div>
          <p class="empty-state__text">
            {{ productService.searchQuery() ? 'No se encontraron productos con ese criterio' : 'No hay productos financieros' }}
          </p>
        </div>
      } @else {
        <div class="table-scroll">
            <div class="table-container">
              <table class="product-table">
                <thead>
                  <tr>
                    <th class="col-logo">Logo</th>
                    <th class="col-name">Nombre del producto</th>
                    <th class="col-desc">
                      Descripción
                      <span class="info-icon" title="Descripción del producto">i</span>
                    </th>
                    <th class="col-date">
                      Fecha de liberación
                      <span class="info-icon" title="Fecha de liberación del producto">i</span>
                    </th>
                    <th class="col-date">
                      Fecha de reestructuración
                      <span class="info-icon" title="Fecha de reestructuración del producto">i</span>
                    </th>
                    <th class="col-actions"></th>
                  </tr>
                </thead>
                <tbody>
                  @for (product of productService.paginatedProducts(); track product.id) {
                    <tr>
                      <td>
                        <div class="avatar">
                          @if (product.logo && !logoError().has(product.id)) {
                            <img
                              class="avatar__img"
                              [src]="product.logo"
                              [alt]="product.name"
                              loading="lazy"
                              (error)="onImageError(product.id)"
                            />
                          }
                          @if (!product.logo || logoError().has(product.id)) {
                            <span class="avatar__initials">{{ getInitials(product.name) }}</span>
                          }
                        </div>
                      </td>
                      <td class="cell-name">{{ product.name }}</td>
                      <td class="cell-desc">{{ product.description }}</td>
                      <td class="cell-date">{{ product.date_release | date : 'dd/MM/yyyy' }}</td>
                      <td class="cell-date">{{ product.date_revision | date : 'dd/MM/yyyy' }}</td>
                      <td class="cell-actions">
                        <app-dropdown-menu
                          (edit)="onEdit(product.id)"
                          (delete)="onDeleteClick(product)"
                        />
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>

          <div class="table-footer-wrapper">
            <app-pagination
              [total]="productService.totalFiltered()"
              [pageSize]="productService.pageSize()"
              (pageSizeChange)="productService.setPageSize($event)"
            />
          </div>
      }
      </div>

    </div>

    <app-confirm-modal
      [visible]="modalVisible()"
      [productName]="modalProductName()"
      (confirm)="onDeleteConfirm()"
      (cancel)="onDeleteCancel()"
    />

    <div class="toast-container">
      @for (notif of notificationService.notifications(); track notif.id) {
        <div
          class="toast"
          [class.toast--error]="notif.type === 'error'"
          [class.toast--success]="notif.type === 'success'"
          role="alert"
          (click)="notificationService.dismiss(notif.id)"
        >
          <span class="toast__icon">
            @if (notif.type === 'success') {
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            } @else {
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            }
          </span>
          <span class="toast__message">{{ notif.message }}</span>
          <div class="toast__progress"></div>
        </div>
      }
    </div>
  `,
  styleUrl: './product-list.component.css',
})
export class ProductListPage implements OnInit {
  private readonly router = inject(Router);

  readonly modalVisible = signal(false);
  readonly modalProductName = signal('');
  readonly logoError = signal<Set<string>>(new Set());
  private productToDelete: string | null = null;

  constructor(
    readonly productService: ProductService,
    readonly loadingService: LoadingService,
    readonly notificationService: NotificationService,
    readonly connectionService: ConnectionService
  ) {}

  ngOnInit(): void {
    this.productService.loadProducts();
  }

  getInitials(name: string): string {
    return name.substring(0, 2).toUpperCase();
  }

  onImageError(productId: string): void {
    this.logoError.update((s) => {
      s.add(productId);
      return new Set(s);
    });
  }

  onEdit(id: string): void {
    this.router.navigate(['/products/edit', id]);
  }

  onDeleteClick(product: { id: string; name: string }): void {
    this.productToDelete = product.id;
    this.modalProductName.set(product.name);
    this.modalVisible.set(true);
  }

  async onDeleteConfirm(): Promise<void> {
    if (this.productToDelete) {
      await this.productService.deleteProduct(this.productToDelete);
    }
    this.onDeleteCancel();
  }

  onDeleteCancel(): void {
    this.modalVisible.set(false);
    this.productToDelete = null;
    this.modalProductName.set('');
  }
}
