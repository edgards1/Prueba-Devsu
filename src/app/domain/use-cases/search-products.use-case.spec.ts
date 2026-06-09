import { SearchProductsUseCase } from './search-products.use-case';
import { FinancialProduct } from '../entities/financial-product.entity';

describe('SearchProductsUseCase', () => {
  let useCase: SearchProductsUseCase;
  const products: FinancialProduct[] = [
    { id: 'trj-crd', name: 'Tarjetas de Crédito', description: 'Tarjeta de consumo bajo crédito', logo: 'visa.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01') },
    { id: 'prst-hip', name: 'Préstamo Hipotecario', description: 'Préstamo para vivienda', logo: 'house.png', date_release: new Date('2023-02-01'), date_revision: new Date('2024-02-01') },
    { id: 'cta-ahr', name: 'Cuenta de Ahorros', description: 'Cuenta para ahorro personal', logo: 'save.png', date_release: new Date('2023-03-01'), date_revision: new Date('2024-03-01') },
  ];

  beforeEach(() => {
    useCase = new SearchProductsUseCase();
  });

  it('should return all products when query is empty', () => {
    const result = useCase.execute(products, '');
    expect(result).toEqual(products);
  });

  it('should return all products when query is whitespace', () => {
    const result = useCase.execute(products, '   ');
    expect(result).toEqual(products);
  });

  it('should filter by id (case insensitive)', () => {
    const result = useCase.execute(products, 'TRJ');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('trj-crd');
  });

  it('should filter by name (case insensitive)', () => {
    const result = useCase.execute(products, 'tarjetas');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Tarjetas de Crédito');
  });

  it('should filter by description', () => {
    const result = useCase.execute(products, 'vivienda');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('prst-hip');
  });

  it('should return empty array when no match', () => {
    const result = useCase.execute(products, 'nonexistent');
    expect(result).toHaveLength(0);
  });

  it('should match partial strings', () => {
    const result = useCase.execute(products, 'cuenta');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('cta-ahr');
  });
});
