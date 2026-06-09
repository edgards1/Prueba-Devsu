import { Injectable, signal } from '@angular/core';

export interface Notification {
  message: string;
  type: 'error' | 'success';
  id: number;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly notifications = signal<Notification[]>([]);
  private counter = 0;

  showError(message: string): void {
    this.show({ message, type: 'error' });
  }

  showSuccess(message: string): void {
    this.show({ message, type: 'success' });
  }

  private show(notif: Omit<Notification, 'id'>): void {
    const id = ++this.counter;
    const notification: Notification = { ...notif, id };
    this.notifications.update((list) => [...list, notification]);
    setTimeout(() => this.dismiss(id), 4500);
  }

  dismiss(id: number): void {
    this.notifications.update((list) => list.filter((n) => n.id !== id));
  }

  clear(): void {
    this.notifications.set([]);
  }
}
