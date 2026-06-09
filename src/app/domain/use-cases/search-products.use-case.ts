import { FinancialProduct } from '../entities/financial-product.entity';

export class SearchProductsUseCase {
  execute(products: FinancialProduct[], query: string): FinancialProduct[] {
    if (!query.trim()) return products;
    const lowerQuery = query.toLowerCase();
    return products.filter(
      (p) =>
        p.id.toLowerCase().includes(lowerQuery) ||
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );
  }
}
