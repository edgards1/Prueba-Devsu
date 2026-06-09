import { CreateProductUseCase } from './create-product.use-case';
import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';
import { FinancialProduct } from '../entities/financial-product.entity';

describe('CreateProductUseCase', () => {
  let useCase: CreateProductUseCase;
  let mockRepo: IFinancialProductRepository;
  const newProduct: FinancialProduct = {
    id: 'new-product',
    name: 'New Product',
    description: 'Description of new product',
    logo: 'logo.png',
    date_release: new Date('2025-01-01'),
    date_revision: new Date('2026-01-01'),
  };

  beforeEach(() => {
    mockRepo = {
      getAll: vi.fn(),
      getById: vi.fn(),
      create: vi.fn().mockResolvedValue(newProduct),
      update: vi.fn(),
      delete: vi.fn(),
      verifyIdentifier: vi.fn(),
    };
    useCase = new CreateProductUseCase(mockRepo);
  });

  it('should create a product via repository', async () => {
    const result = await useCase.execute(newProduct);
    expect(result).toEqual(newProduct);
    expect(mockRepo.create).toHaveBeenCalledWith(newProduct);
  });

  it('should propagate repository errors', async () => {
    mockRepo.create = vi.fn().mockRejectedValue(new Error('Duplicate ID'));
    useCase = new CreateProductUseCase(mockRepo);
    await expect(useCase.execute(newProduct)).rejects.toThrow('Duplicate ID');
  });
});
