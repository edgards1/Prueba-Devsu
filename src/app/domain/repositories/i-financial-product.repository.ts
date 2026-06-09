import { FinancialProduct } from '../entities/financial-product.entity';

export interface IFinancialProductRepository {
  getAll(): Promise<FinancialProduct[]>;
  getById(id: string): Promise<FinancialProduct | null>;
  create(product: FinancialProduct): Promise<FinancialProduct>;
  update(id: string, product: Partial<FinancialProduct>): Promise<FinancialProduct>;
  delete(id: string): Promise<void>;
  verifyIdentifier(id: string): Promise<boolean>;
}
