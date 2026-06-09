import { IFinancialProductRepository } from '../repositories/i-financial-product.repository';

export class VerifyProductIdUseCase {
  constructor(private readonly repository: IFinancialProductRepository) {}

  async execute(id: string): Promise<boolean> {
    return this.repository.verifyIdentifier(id);
  }
}
