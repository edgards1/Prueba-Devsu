import { Injectable, Inject } from '@angular/core';
import { IFinancialProductRepository } from '../../domain/repositories/i-financial-product.repository';
import { FinancialProduct } from '../../domain/entities/financial-product.entity';
import { IProductDataSource } from '../datasources/i-product.datasource';
import { ProductMapper } from '../mappers/product.mapper';
import { PRODUCT_DATASOURCE } from '../../core/di/tokens';

@Injectable()
export class FinancialProductRepository implements IFinancialProductRepository {
  constructor(@Inject(PRODUCT_DATASOURCE) private readonly dataSource: IProductDataSource) {}

  async getAll(): Promise<FinancialProduct[]> {
    const dtos = await this.dataSource.getAll();
    return dtos.map(ProductMapper.toDomain);
  }

  async getById(id: string): Promise<FinancialProduct | null> {
    try {
      const dto = await this.dataSource.getById(id);
      return ProductMapper.toDomain(dto);
    } catch {
      return null;
    }
  }

  async create(product: FinancialProduct): Promise<FinancialProduct> {
    const dto = await this.dataSource.create(ProductMapper.toDTO(product));
    return ProductMapper.toDomain(dto);
  }

  async update(id: string, product: Partial<FinancialProduct>): Promise<FinancialProduct> {
    const dto = await this.dataSource.update(id, product);
    return ProductMapper.toDomain(dto);
  }

  async delete(id: string): Promise<void> {
    await this.dataSource.delete(id);
  }

  async verifyIdentifier(id: string): Promise<boolean> {
    return this.dataSource.verifyIdentifier(id);
  }
}
