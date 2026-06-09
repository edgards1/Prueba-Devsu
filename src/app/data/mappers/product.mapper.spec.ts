import { ProductMapper, ProductDTO } from './product.mapper';
import { FinancialProduct } from '../../domain/entities/financial-product.entity';

describe('ProductMapper', () => {
  const dto: ProductDTO = {
    id: 'trj-crd',
    name: 'Tarjetas de Crédito',
    description: 'Tarjeta de consumo bajo crédito',
    logo: 'https://example.com/logo.png',
    date_release: new Date('2023-02-01'),
    date_revision: new Date('2024-02-01'),
  };

  const domain: FinancialProduct = { ...dto };

  it('should map DTO to domain entity', () => {
    const result = ProductMapper.toDomain(dto);
    expect(result).toEqual(domain);
  });

  it('should map domain entity to DTO', () => {
    const result = ProductMapper.toDTO(domain);
    expect(result).toEqual(dto);
  });

  it('should preserve all fields during mapping', () => {
    const domainResult = ProductMapper.toDomain(dto);
    const dtoResult = ProductMapper.toDTO(domainResult);
    expect(dtoResult).toEqual(dto);
  });
});
