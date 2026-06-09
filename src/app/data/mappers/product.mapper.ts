import { FinancialProduct } from '../../domain/entities/financial-product.entity';

export interface ProductDTO {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: Date;
  date_revision: Date;
}

export class ProductMapper {
  static toDomain(dto: ProductDTO): FinancialProduct {
    return { ...dto };
  }

  static toDTO(domain: FinancialProduct): ProductDTO {
    return { ...domain };
  }
}
