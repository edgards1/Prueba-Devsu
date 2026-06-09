import { UpdateProductUseCase } from './update-product.use-case';
import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';
import { FinancialProduct } from '../entities/financial-product.entity';

describe('UpdateProductUseCase', () => {
  let useCase: UpdateProductUseCase;
  let mockRepo: IFinancialProductRepository;

  beforeEach(() => {
    mockRepo = {
      getAll: vi.fn(),
      getById: vi.fn(),
      create: vi.fn(),
      update: vi.fn().mockResolvedValue({ id: '1', name: 'Updated Name', description: 'Desc', logo: 'logo.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01') } as FinancialProduct),
      delete: vi.fn(),
      verifyIdentifier: vi.fn(),
    };
    useCase = new UpdateProductUseCase(mockRepo);
  });

  it('should update a product via repository', async () => {
    const updateData: Partial<FinancialProduct> = { name: 'Updated Name' };
    const result = await useCase.execute('1', updateData);
    expect(result.name).toBe('Updated Name');
    expect(mockRepo.update).toHaveBeenCalledWith('1', updateData);
  });
});
