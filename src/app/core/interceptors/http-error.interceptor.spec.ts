import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { HttpClient } from '@angular/common/http';
import { httpErrorInterceptor } from './http-error.interceptor';
import { NotificationService } from '../utils/notification.service';

describe('httpErrorInterceptor', () => {
  let httpClient: HttpClient;
  let httpMock: HttpTestingController;
  let notificationService: NotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([httpErrorInterceptor])),
        provideHttpClientTesting(),
        NotificationService,
      ],
    });

    httpClient = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    notificationService = TestBed.inject(NotificationService);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should show error notification on network error', () => {
    const spy = vi.spyOn(notificationService, 'showError');
    httpClient.get('/test').subscribe({
      error: () => {},
    });

    const req = httpMock.expectOne('/test');
    req.error(new ProgressEvent('error'));

    expect(spy).toHaveBeenCalledWith('Error de conexión. Intente nuevamente.');
  });

  it('should show error notification on server error', () => {
    const spy = vi.spyOn(notificationService, 'showError');
    httpClient.get('/test').subscribe({
      error: () => {},
    });

    const req = httpMock.expectOne('/test');
    req.flush({ message: 'Server error' }, { status: 500, statusText: 'Server Error' });

    expect(spy).toHaveBeenCalledWith('Server error');
  });

  it('should show generic error on unknown error', () => {
    const spy = vi.spyOn(notificationService, 'showError');
    httpClient.get('/test').subscribe({
      error: () => {},
    });

    const req = httpMock.expectOne('/test');
    req.flush({}, { status: 400, statusText: 'Bad Request' });

    expect(spy).toHaveBeenCalledWith('Ocurrió un error inesperado.');
  });
});
