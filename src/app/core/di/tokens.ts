import { InjectionToken } from '@angular/core';
import { IFinancialProductRepository } from '../../domain/repositories/i-financial-product.repository';
import { IProductDataSource } from '../../data/datasources/i-product.datasource';

export const PRODUCT_DATASOURCE = new InjectionToken<IProductDataSource>('PRODUCT_DATASOURCE');
export const PRODUCT_REPOSITORY = new InjectionToken<IFinancialProductRepository>('PRODUCT_REPOSITORY');
