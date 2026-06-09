import { TestBed } from '@angular/core/testing';
import { ProductService } from './product.service';
import { LoadingService } from '../../core/utils/loading.service';
import { NotificationService } from '../../core/utils/notification.service';
import { IFinancialProductRepository } from '../../domain/repositories/i-financial-product.repository';
import { PRODUCT_REPOSITORY } from '../../core/di/tokens';
import { FinancialProduct } from '../../domain/entities/financial-product.entity';

describe('ProductService', () => {
  let service: ProductService;
  let mockRepo: IFinancialProductRepository;

  const mockProducts: FinancialProduct[] = [
    { id: '1', name: 'Alpha', description: 'First product', logo: 'a.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01') },
    { id: '2', name: 'Beta', description: 'Second product', logo: 'b.png', date_release: new Date('2023-02-01'), date_revision: new Date('2024-02-01') },
    { id: '3', name: 'Gamma', description: 'Third product', logo: 'c.png', date_release: new Date('2023-03-01'), date_revision: new Date('2024-03-01') },
    { id: '4', name: 'Delta', description: 'Fourth product', logo: 'd.png', date_release: new Date('2023-04-01'), date_revision: new Date('2024-04-01') },
    { id: '5', name: 'Epsilon', description: 'Fifth product', logo: 'e.png', date_release: new Date('2023-05-01'), date_revision: new Date('2024-05-01') },
    { id: '6', name: 'Zeta', description: 'Sixth product', logo: 'f.png', date_release: new Date('2023-06-01'), date_revision: new Date('2024-06-01') },
  ];

  beforeEach(() => {
    mockRepo = {
      getAll: vi.fn().mockResolvedValue(mockProducts),
      getById: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      verifyIdentifier: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        ProductService,
        LoadingService,
        NotificationService,
        { provide: PRODUCT_REPOSITORY, useValue: mockRepo },
      ],
    });
    service = TestBed.inject(ProductService);
  });

  it('should load products', async () => {
    await service.loadProducts();
    expect(service.allProducts().length).toBe(6);
    expect(mockRepo.getAll).toHaveBeenCalled();
  });

  it('should filter products by search query', async () => {
    await service.loadProducts();
    service.setSearchQuery('alpha');
    expect(service.filteredProducts().length).toBe(1);
    expect(service.filteredProducts()[0].id).toBe('1');
  });

  it('should return all products when search query is empty', async () => {
    await service.loadProducts();
    service.setSearchQuery('');
    expect(service.filteredProducts().length).toBe(6);
  });

  it('should paginate products', async () => {
    await service.loadProducts();
    service.setPageSize(2);
    expect(service.paginatedProducts().length).toBe(2);
    expect(service.totalPages()).toBe(3);
  });

  it('should change page correctly', async () => {
    await service.loadProducts();
    service.setPageSize(2);
    service.goToPage(2);
    expect(service.currentPage()).toBe(2);
    expect(service.paginatedProducts()[0].id).toBe('3');
  });

  it('should not go below page 1', async () => {
    await service.loadProducts();
    service.goToPage(0);
    expect(service.currentPage()).toBe(1);
  });

  it('should not exceed total pages', async () => {
    await service.loadProducts();
    service.setPageSize(2);
    service.goToPage(999);
    expect(service.currentPage()).toBe(3);
  });

  it('should reset to page 1 on search', async () => {
    await service.loadProducts();
    service.setPageSize(2);
    service.goToPage(2);
    service.setSearchQuery('alpha');
    expect(service.currentPage()).toBe(1);
  });

  it('should reset to page 1 on page size change', async () => {
    await service.loadProducts();
    service.setPageSize(2);
    service.goToPage(2);
    service.setPageSize(5);
    expect(service.currentPage()).toBe(1);
  });

  it('should call repository create on createProduct', async () => {
    mockRepo.create = vi.fn().mockResolvedValue(mockProducts[0]);
    const newProduct: FinancialProduct = {
      id: 'new', name: 'New', description: 'New product', logo: 'n.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01'),
    };
    const result = await service.createProduct(newProduct);
    expect(result).toBe(true);
    expect(mockRepo.create).toHaveBeenCalledWith(newProduct);
  });

  it('should call repository update on updateProduct', async () => {
    mockRepo.update = vi.fn().mockResolvedValue(mockProducts[0]);
    const result = await service.updateProduct('1', { name: 'Updated' });
    expect(result).toBe(true);
    expect(mockRepo.update).toHaveBeenCalledWith('1', { name: 'Updated' });
  });

  it('should call repository delete on deleteProduct', async () => {
    mockRepo.delete = vi.fn().mockResolvedValue(undefined);
    const result = await service.deleteProduct('1');
    expect(result).toBe(true);
    expect(mockRepo.delete).toHaveBeenCalledWith('1');
  });

  it('should get product by id', async () => {
    mockRepo.getById = vi.fn().mockResolvedValue(mockProducts[0]);
    const result = await service.getProductById('1');
    expect(result).toEqual(mockProducts[0]);
  });
});
