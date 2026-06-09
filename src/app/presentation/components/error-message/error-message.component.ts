import { Component, input } from '@angular/core';

@Component({
  selector: 'app-error-message',
  standalone: true,
  template: `
    @if (message()) {
      <div class="error-message" role="alert">
        <span class="error-message__icon">!</span>
        <span class="error-message__text">{{ message() }}</span>
      </div>
    }
  `,
  styleUrl: './error-message.component.css',
})
export class ErrorMessageComponent {
  readonly message = input<string>('');
}
