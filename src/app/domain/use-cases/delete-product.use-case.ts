import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';

export class DeleteProductUseCase {
  constructor(private readonly repository: IFinancialProductRepository) {}

  execute(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}
