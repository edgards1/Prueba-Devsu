import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  readonly loading = signal(false);
  private counter = 0;

  show(): void {
    this.counter++;
    this.loading.set(true);
  }

  hide(): void {
    this.counter = Math.max(0, this.counter - 1);
    if (this.counter === 0) this.loading.set(false);
  }

  reset(): void {
    this.counter = 0;
    this.loading.set(false);
  }
}
