import { TestBed } from '@angular/core/testing';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationService);
  });

  it('should initially have empty notifications', () => {
    expect(service.notifications().length).toBe(0);
  });

  it('should show error notification', () => {
    service.showError('Error message');
    expect(service.notifications().length).toBe(1);
    expect(service.notifications()[0].message).toBe('Error message');
    expect(service.notifications()[0].type).toBe('error');
  });

  it('should show success notification', () => {
    service.showSuccess('Success message');
    expect(service.notifications().length).toBe(1);
    expect(service.notifications()[0].type).toBe('success');
  });

  it('should dismiss notification by id', () => {
    service.showError('Test');
    const id = service.notifications()[0].id;
    service.dismiss(id);
    expect(service.notifications().length).toBe(0);
  });

  it('should clear all notifications', () => {
    service.showError('Test 1');
    service.showError('Test 2');
    service.clear();
    expect(service.notifications().length).toBe(0);
  });
});
