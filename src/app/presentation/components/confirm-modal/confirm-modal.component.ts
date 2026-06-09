import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  template: `
    @if (visible()) {
      <div class="modal-overlay" (click)="onOverlayClick()" role="dialog" aria-modal="true">
        <div class="modal" [class.modal--shake]="shaking()" (click)="$event.stopPropagation()" (animationend)="shaking.set(false)">
          <div class="modal__body">
            <p class="modal__message">
              ¿Estas seguro de eliminar el producto {{ productName() }}?
            </p>
          </div>
          <div class="modal__divider"></div>
          <div class="modal__footer">
            <button class="btn modal__btn--cancel" (click)="cancel.emit()">
              Cancelar
            </button>
            <button class="btn modal__btn--confirm" (click)="confirm.emit()">
              Confirmar
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './confirm-modal.component.css',
})
export class ConfirmModalComponent {
  readonly visible = input(false);
  readonly productName = input('');
  readonly confirm = output<void>();
  readonly cancel = output<void>();
  readonly shaking = signal(false);

  onOverlayClick(): void {
    this.shaking.set(true);
  }
}
