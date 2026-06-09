import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductListPage } from './product-list.component';
import { ProductService } from '../../services/product.service';
import { LoadingService } from '../../../core/utils/loading.service';
import { NotificationService } from '../../../core/utils/notification.service';
import { IFinancialProductRepository } from '../../../domain/repositories/i-financial-product.repository';
import { PRODUCT_REPOSITORY } from '../../../core/di/tokens';
import { FinancialProduct } from '../../../domain/entities/financial-product.entity';

describe('ProductListPage', () => {
  let mockRepo: IFinancialProductRepository;

  const mockProducts: FinancialProduct[] = [
    { id: '1', name: 'Product 1', description: 'Desc 1', logo: 'logo1.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01') },
    { id: '2', name: 'Product 2', description: 'Desc 2', logo: 'logo2.png', date_release: new Date('2023-02-01'), date_revision: new Date('2024-02-01') },
  ];

  beforeEach(async () => {
    mockRepo = {
      getAll: vi.fn().mockResolvedValue(mockProducts),
      getById: vi.fn().mockResolvedValue(mockProducts[0]),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      verifyIdentifier: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [ProductListPage],
      providers: [
        provideRouter([]),
        { provide: PRODUCT_REPOSITORY, useValue: mockRepo },
        LoadingService,
        NotificationService,
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ProductListPage);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should load products on init', async () => {
    const fixture = TestBed.createComponent(ProductListPage);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(mockRepo.getAll).toHaveBeenCalled();
  });

  it('should display Agregar button', () => {
    const fixture = TestBed.createComponent(ProductListPage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const addBtn = compiled.querySelector('.btn--primary');
    expect(addBtn).toBeTruthy();
    expect(addBtn?.textContent?.trim()).toBe('Agregar');
  });

  it('should render table when products exist', async () => {
    const fixture = TestBed.createComponent(ProductListPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const table = compiled.querySelector('.product-table');
    expect(table).toBeTruthy();
  });

  it('should show empty state when no products', async () => {
    mockRepo.getAll = vi.fn().mockResolvedValue([]);
    const fixture = TestBed.createComponent(ProductListPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.empty-state')).toBeTruthy();
  });

  it('should show modal on delete click', () => {
    const fixture = TestBed.createComponent(ProductListPage);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    component.onDeleteClick({ id: '1', name: 'Product 1' });
    expect(component.modalVisible()).toBe(true);
    expect(component.modalProductName()).toBe('Product 1');
  });

  it('should hide modal on cancel', () => {
    const fixture = TestBed.createComponent(ProductListPage);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    component.onDeleteClick({ id: '1', name: 'Product 1' });
    expect(component.modalVisible()).toBe(true);
    component.onDeleteCancel();
    expect(component.modalVisible()).toBe(false);
  });

  it('should navigate to edit when onEdit called', () => {
    const fixture = TestBed.createComponent(ProductListPage);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const routerSpy = vi.spyOn(component['router'], 'navigate');
    component.onEdit('1');
    expect(routerSpy).toHaveBeenCalledWith(['/products/edit', '1']);
  });

  it('should get initials from product name', () => {
    const fixture = TestBed.createComponent(ProductListPage);
    const component = fixture.componentInstance;
    expect(component.getInitials('Tarjetas de Crédito')).toBe('TA');
    expect(component.getInitials('Préstamo')).toBe('PR');
  });

  it('should handle image error', () => {
    const fixture = TestBed.createComponent(ProductListPage);
    const component = fixture.componentInstance;
    expect(component.logoError().has('1')).toBe(false);
    component.onImageError('1');
    expect(component.logoError().has('1')).toBe(true);
  });
});
