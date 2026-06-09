import { Component, output, signal, HostListener, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-dropdown-menu',
  standalone: true,
  template: `
    <div class="dropdown" #dropdownRef>
      <button class="dropdown__trigger" (click)="toggle()" aria-label="Opciones">
        <span class="dropdown__dots"></span>
      </button>
      @if (isOpen()) {
        <div class="dropdown__menu" [style.position]="'fixed'" [style.top.px]="menuTop()" [style.right.px]="menuRight()" role="menu">
          <button class="dropdown__item" role="menuitem" (click)="onEdit()">
            <span class="dropdown__icon">&#9998;</span>
            Editar
          </button>
          <button class="dropdown__item dropdown__item--danger" role="menuitem" (click)="onDelete()">
            <span class="dropdown__icon">&#10005;</span>
            Eliminar
          </button>
        </div>
      }
    </div>
  `,
  styleUrl: './dropdown-menu.component.css',
})
export class DropdownMenuComponent {
  readonly edit = output<void>();
  readonly delete = output<void>();
  readonly isOpen = signal(false);
  readonly menuTop = signal(0);
  readonly menuRight = signal(0);

  @ViewChild('dropdownRef', { static: true }) dropdownRef!: ElementRef<HTMLElement>;

  toggle(): void {
    if (this.isOpen()) {
      this.close();
    } else {
      const rect = this.dropdownRef.nativeElement.getBoundingClientRect();
      this.menuTop.set(rect.bottom);
      this.menuRight.set(window.innerWidth - rect.right);
      this.isOpen.set(true);
    }
  }

  close(): void {
    this.isOpen.set(false);
  }

  onEdit(): void {
    this.close();
    this.edit.emit();
  }

  onDelete(): void {
    this.close();
    this.delete.emit();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown')) {
      this.close();
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.close();
  }
}
