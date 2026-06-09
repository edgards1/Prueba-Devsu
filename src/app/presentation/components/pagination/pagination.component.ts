import { Component, input, output } from '@angular/core';
import { PAGE_SIZES } from '../../../shared/constants/api.constants';

@Component({
  selector: 'app-pagination',
  standalone: true,
  template: `
    <div class="table-footer">
      <span class="table-footer__count">{{ total() }} Resultados</span>
      <select
        class="table-footer__select"
        [value]="pageSize()"
        (change)="onPageSizeChange($event)"
      >
        @for (size of pageSizes; track size) {
          <option [value]="size">{{ size }}</option>
        }
      </select>
    </div>
  `,
  styleUrl: './pagination.component.css',
})
export class PaginationComponent {
  readonly pageSizes = PAGE_SIZES;
  readonly total = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly pageSizeChange = output<number>();

  onPageSizeChange(event: Event): void {
    const value = Number((event.target as HTMLSelectElement).value);
    this.pageSizeChange.emit(value);
  }
}
