import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';
import { FinancialProduct } from '../entities/financial-product.entity';

export class UpdateProductUseCase {
  constructor(private readonly repository: IFinancialProductRepository) {}

  execute(id: string, product: Partial<FinancialProduct>): Promise<FinancialProduct> {
    return this.repository.update(id, product);
  }
}
