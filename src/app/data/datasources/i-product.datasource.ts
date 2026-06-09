import { ProductDTO } from '../mappers/product.mapper';

export interface IProductDataSource {
  getAll(): Promise<ProductDTO[]>;
  getById(id: string): Promise<ProductDTO>;
  create(product: ProductDTO): Promise<ProductDTO>;
  update(id: string, product: Partial<ProductDTO>): Promise<ProductDTO>;
  delete(id: string): Promise<void>;
  verifyIdentifier(id: string): Promise<boolean>;
}
