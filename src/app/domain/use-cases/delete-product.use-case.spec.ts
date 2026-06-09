import { DeleteProductUseCase } from './delete-product.use-case';
import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';

describe('DeleteProductUseCase', () => {
  let useCase: DeleteProductUseCase;
  let mockRepo: IFinancialProductRepository;

  beforeEach(() => {
    mockRepo = {
      getAll: vi.fn(),
      getById: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn().mockResolvedValue(undefined),
      verifyIdentifier: vi.fn(),
    };
    useCase = new DeleteProductUseCase(mockRepo);
  });

  it('should delete a product via repository', async () => {
    await useCase.execute('1');
    expect(mockRepo.delete).toHaveBeenCalledWith('1');
  });

  it('should propagate repository errors', async () => {
    mockRepo.delete = vi.fn().mockRejectedValue(new Error('Not found'));
    useCase = new DeleteProductUseCase(mockRepo);
    await expect(useCase.execute('1')).rejects.toThrow('Not found');
  });
});
