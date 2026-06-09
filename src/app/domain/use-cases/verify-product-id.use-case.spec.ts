import { VerifyProductIdUseCase } from './verify-product-id.use-case';
import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';

describe('VerifyProductIdUseCase', () => {
  let useCase: VerifyProductIdUseCase;
  let mockRepo: IFinancialProductRepository;

  beforeEach(() => {
    mockRepo = {
      getAll: vi.fn(),
      getById: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      verifyIdentifier: vi.fn(),
    };
    useCase = new VerifyProductIdUseCase(mockRepo);
  });

  it('should return true when id exists', async () => {
    mockRepo.verifyIdentifier = vi.fn().mockResolvedValue(true);
    useCase = new VerifyProductIdUseCase(mockRepo);
    const result = await useCase.execute('existing-id');
    expect(result).toBe(true);
  });

  it('should return false when id does not exist', async () => {
    mockRepo.verifyIdentifier = vi.fn().mockResolvedValue(false);
    useCase = new VerifyProductIdUseCase(mockRepo);
    const result = await useCase.execute('new-id');
    expect(result).toBe(false);
  });

  it('should propagate repository errors', async () => {
    mockRepo.verifyIdentifier = vi.fn().mockRejectedValue(new Error('Error'));
    useCase = new VerifyProductIdUseCase(mockRepo);
    await expect(useCase.execute('id')).rejects.toThrow('Error');
  });
});
