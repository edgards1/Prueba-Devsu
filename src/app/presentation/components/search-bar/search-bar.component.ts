import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DEBOUNCE_TIME } from '../../../shared/constants/api.constants';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="search-wrapper">
      <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
      </svg>
      <input
        class="search-bar"
        type="text"
        placeholder="Search..."
        [ngModel]="query()"
        (ngModelChange)="onSearch($event)"
        #searchInput
        aria-label="Buscar productos"
      />
      @if (query()) {
        <button class="search-clear" (click)="onClear(searchInput)" aria-label="Limpiar búsqueda">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      }
    </div>
  `,
  styleUrl: './search-bar.component.css',
})
export class SearchBarComponent {
  readonly query = model.required<string>();
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;

  onSearch(value: string): void {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.query.set(value);
    }, DEBOUNCE_TIME);
  }

  onClear(input: HTMLInputElement): void {
    this.query.set('');
    input.value = '';
    input.focus();
  }
}
