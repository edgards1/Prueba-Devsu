import { Component, input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  template: `
    @if (type() === 'form') {
      <div class="skeleton skeleton--form">
        <div class="skeleton__row skeleton__header">
          <div class="skeleton__item skeleton__back"></div>
          <div class="skeleton__item skeleton__form-title"></div>
        </div>
        <div class="skeleton__grid">
          <div class="skeleton__field">
            <div class="skeleton__item skeleton__label"></div>
            <div class="skeleton__item skeleton__input"></div>
          </div>
          <div class="skeleton__field">
            <div class="skeleton__item skeleton__label"></div>
            <div class="skeleton__item skeleton__input"></div>
          </div>
          <div class="skeleton__field">
            <div class="skeleton__item skeleton__label"></div>
            <div class="skeleton__item skeleton__input"></div>
          </div>
          <div class="skeleton__field">
            <div class="skeleton__item skeleton__label"></div>
            <div class="skeleton__item skeleton__input"></div>
          </div>
          <div class="skeleton__field skeleton__field--full">
            <div class="skeleton__item skeleton__label"></div>
            <div class="skeleton__item skeleton__input"></div>
          </div>
          <div class="skeleton__field skeleton__field--full">
            <div class="skeleton__item skeleton__label"></div>
            <div class="skeleton__item skeleton__textarea"></div>
          </div>
          <div class="skeleton__field skeleton__field--half">
            <div class="skeleton__item skeleton__label"></div>
            <div class="skeleton__item skeleton__input"></div>
          </div>
          <div class="skeleton__field skeleton__field--half">
            <div class="skeleton__item skeleton__label"></div>
            <div class="skeleton__item skeleton__input"></div>
          </div>
        </div>
        <div class="skeleton__row skeleton__footer">
          <div class="skeleton__item skeleton__btn"></div>
        </div>
      </div>
    } @else {
      <div class="skeleton skeleton--card">
        <div class="skeleton__item skeleton__image"></div>
        <div class="skeleton__item skeleton__title"></div>
        <div class="skeleton__item skeleton__text"></div>
        <div class="skeleton__item skeleton__text--short"></div>
      </div>
    }
  `,
  styleUrl: './skeleton.component.css',
})
export class SkeletonComponent {
  readonly type = input<'card' | 'form'>('card');
}
