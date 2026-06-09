import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';
import { FinancialProduct } from '../entities/financial-product.entity';

export class CreateProductUseCase {
  constructor(private readonly repository: IFinancialProductRepository) {}

  execute(product: FinancialProduct): Promise<FinancialProduct> {
    return this.repository.create(product);
  }
}
