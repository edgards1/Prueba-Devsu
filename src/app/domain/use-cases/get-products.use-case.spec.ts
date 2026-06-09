import { GetProductsUseCase } from './get-products.use-case';
import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';
import { FinancialProduct } from '../entities/financial-product.entity';

describe('GetProductsUseCase', () => {
  let useCase: GetProductsUseCase;
  let mockRepo: IFinancialProductRepository;

  const mockProducts: FinancialProduct[] = [
    { id: '1', name: 'Product 1', description: 'Desc 1', logo: 'logo1.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01') },
    { id: '2', name: 'Product 2', description: 'Desc 2', logo: 'logo2.png', date_release: new Date('2023-02-01'), date_revision: new Date('2024-02-01') },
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
    useCase = new GetProductsUseCase(mockRepo);
  });

  it('should be created', () => {
    expect(useCase).toBeTruthy();
  });

  it('should return products from repository', async () => {
    const result = await useCase.execute();
    expect(result).toEqual(mockProducts);
    expect(mockRepo.getAll).toHaveBeenCalledTimes(1);
  });

  it('should propagate repository errors', async () => {
    mockRepo.getAll = vi.fn().mockRejectedValue(new Error('Network error'));
    useCase = new GetProductsUseCase(mockRepo);
    await expect(useCase.execute()).rejects.toThrow('Network error');
  });
});
