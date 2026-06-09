import { Injectable, signal, OnDestroy } from '@angular/core';
import { API_CONFIG } from '../../shared/constants/api.constants';

@Injectable({ providedIn: 'root' })
export class ConnectionService implements OnDestroy {
  readonly isOnline = signal(true);

  private readonly healthUrl = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PRODUCTS}`;
  private pollTimer: ReturnType<typeof setInterval> | undefined;
  private readonly onLineHandler = () => this.checkBackend();
  private readonly offLineHandler = () => this.isOnline.set(false);

  constructor() {
    this.checkBackend();
    this.pollTimer = setInterval(() => this.checkBackend(), 15000);
    window.addEventListener('online', this.onLineHandler);
    window.addEventListener('offline', this.offLineHandler);
  }

  ngOnDestroy(): void {
    clearInterval(this.pollTimer);
    window.removeEventListener('online', this.onLineHandler);
    window.removeEventListener('offline', this.offLineHandler);
  }

  private async checkBackend(): Promise<void> {
    if (!navigator.onLine) {
      this.isOnline.set(false);
      return;
    }
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(this.healthUrl, {
        method: 'GET',
        signal: controller.signal,
      });
      clearTimeout(timeout);
      this.isOnline.set(res.ok);
    } catch {
      this.isOnline.set(false);
    }
  }
}
