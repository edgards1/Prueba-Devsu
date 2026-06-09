import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductFormPage } from './product-form.component';
import { ProductService } from '../../services/product.service';
import { LoadingService } from '../../../core/utils/loading.service';
import { NotificationService } from '../../../core/utils/notification.service';
import { IFinancialProductRepository } from '../../../domain/repositories/i-financial-product.repository';
import { PRODUCT_REPOSITORY } from '../../../core/di/tokens';

describe('ProductFormPage', () => {
  let mockRepo: IFinancialProductRepository;

  beforeEach(async () => {
    mockRepo = {
      getAll: vi.fn(),
      getById: vi.fn().mockResolvedValue({
        id: 'test-id',
        name: 'Test Product',
        description: 'Test Description',
        logo: 'logo.png',
        date_release: '2023-01-01T00:00:00.000Z',
        date_revision: '2024-01-01T00:00:00.000Z',
      }),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      verifyIdentifier: vi.fn().mockResolvedValue(false),
    };

    await TestBed.configureTestingModule({
      imports: [ProductFormPage],
      providers: [
        provideRouter([]),
        { provide: PRODUCT_REPOSITORY, useValue: mockRepo },
        LoadingService,
        NotificationService,
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ProductFormPage);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have form with required controls', () => {
    const fixture = TestBed.createComponent(ProductFormPage);
    fixture.detectChanges();
    expect(fixture.componentInstance.form.get('id')).toBeTruthy();
    expect(fixture.componentInstance.form.get('name')).toBeTruthy();
    expect(fixture.componentInstance.form.get('description')).toBeTruthy();
    expect(fixture.componentInstance.form.get('logo')).toBeTruthy();
    expect(fixture.componentInstance.form.get('date_release')).toBeTruthy();
    expect(fixture.componentInstance.form.get('date_revision')).toBeTruthy();
  });

  it('should validate required fields', () => {
    const fixture = TestBed.createComponent(ProductFormPage);
    fixture.detectChanges();
    const form = fixture.componentInstance.form;
    expect(form.get('id')?.hasError('required')).toBe(true);
    expect(form.get('name')?.hasError('required')).toBe(true);
    expect(form.get('description')?.hasError('required')).toBe(true);
    expect(form.get('logo')?.hasError('required')).toBe(true);
    expect(form.get('date_release')?.hasError('required')).toBe(true);
    expect(form.get('date_revision')?.hasError('required')).toBe(true);
  });

  it('should mark all fields as touched on invalid submit', () => {
    const fixture = TestBed.createComponent(ProductFormPage);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    component.onSubmit();
    expect(component.form.get('id')?.touched).toBe(true);
    expect(component.form.get('name')?.touched).toBe(true);
  });

  it('should show Reiniciar and submit buttons', () => {
    const fixture = TestBed.createComponent(ProductFormPage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = compiled.querySelectorAll('.form__actions button');
    expect(buttons.length).toBe(2);
    expect(buttons[0].textContent?.trim()).toBe('Reiniciar');
  });

  it('should have title for add mode', () => {
    const fixture = TestBed.createComponent(ProductFormPage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.form__title')?.textContent).toContain('Agregar Producto');
  });
});
