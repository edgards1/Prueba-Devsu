import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';
import { FinancialProduct } from '../entities/financial-product.entity';

export class GetProductsUseCase {
  constructor(private readonly repository: IFinancialProductRepository) {}

  execute(): Promise<FinancialProduct[]> {
    return this.repository.getAll();
  }
}
