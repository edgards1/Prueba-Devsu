import { TestBed } from '@angular/core/testing';
import { FinancialProductRepository } from './financial-product.repository';
import { IProductDataSource } from '../datasources/i-product.datasource';
import { PRODUCT_DATASOURCE } from '../../core/di/tokens';
import { ProductDTO } from '../mappers/product.mapper';

describe('FinancialProductRepository', () => {
  let repository: FinancialProductRepository;
  let mockDataSource: IProductDataSource;

  const mockDTOs: ProductDTO[] = [
    { id: '1', name: 'Product 1', description: 'Desc 1', logo: 'logo1.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01') },
    { id: '2', name: 'Product 2', description: 'Desc 2', logo: 'logo2.png', date_release: new Date('2023-02-01'), date_revision: new Date('2024-02-01') },
  ];

  beforeEach(() => {
    mockDataSource = {
      getAll: vi.fn().mockResolvedValue(mockDTOs),
      getById: vi.fn().mockResolvedValue(mockDTOs[0]),
      create: vi.fn().mockResolvedValue(mockDTOs[0]),
      update: vi.fn().mockResolvedValue(mockDTOs[0]),
      delete: vi.fn().mockResolvedValue(undefined),
      verifyIdentifier: vi.fn().mockResolvedValue(true),
    };

    TestBed.configureTestingModule({
      providers: [
        FinancialProductRepository,
        { provide: PRODUCT_DATASOURCE, useValue: mockDataSource },
      ],
    });
    repository = TestBed.inject(FinancialProductRepository);
  });

  it('should get all products', async () => {
    const result = await repository.getAll();
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe('1');
    expect(result[1].id).toBe('2');
  });

  it('should get product by id', async () => {
    const result = await repository.getById('1');
    expect(result).not.toBeNull();
    expect(result!.id).toBe('1');
  });

  it('should return null when product not found', async () => {
    mockDataSource.getById = vi.fn().mockRejectedValue(new Error('Not found'));
    const result = await repository.getById('nonexistent');
    expect(result).toBeNull();
  });

  it('should create a product', async () => {
    const result = await repository.create({
      id: '1', name: 'Product 1', description: 'Desc 1', logo: 'logo1.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01'),
    });
    expect(result.id).toBe('1');
  });

  it('should update a product', async () => {
    const updatedDTO = { ...mockDTOs[0], name: 'Updated' };
    mockDataSource.update = vi.fn().mockResolvedValue(updatedDTO);
    const result = await repository.update('1', { name: 'Updated' });
    expect(result.name).toBe('Updated');
  });

  it('should delete a product', async () => {
    await repository.delete('1');
    expect(mockDataSource.delete).toHaveBeenCalledWith('1');
  });

  it('should verify identifier', async () => {
    const result = await repository.verifyIdentifier('1');
    expect(result).toBe(true);
  });
});
