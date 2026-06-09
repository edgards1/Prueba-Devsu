import { TestBed } from '@angular/core/testing';
import { LoadingService } from './loading.service';

describe('LoadingService', () => {
  let service: LoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoadingService);
  });

  it('should initially be not loading', () => {
    expect(service.loading()).toBe(false);
  });

  it('should set loading to true on show', () => {
    service.show();
    expect(service.loading()).toBe(true);
  });

  it('should set loading to false on hide', () => {
    service.show();
    service.hide();
    expect(service.loading()).toBe(false);
  });

  it('should handle multiple show calls with counter', () => {
    service.show();
    service.show();
    service.hide();
    expect(service.loading()).toBe(true);
    service.hide();
    expect(service.loading()).toBe(false);
  });

  it('should reset loading state', () => {
    service.show();
    service.show();
    service.reset();
    expect(service.loading()).toBe(false);
  });

  it('should not go below zero on hide', () => {
    service.hide();
    expect(service.loading()).toBe(false);
  });
});
