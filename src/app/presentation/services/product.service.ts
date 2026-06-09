import { Injectable, Inject, signal, computed } from '@angular/core';
import { IFinancialProductRepository } from '../../domain/repositories/i-financial-product.repository';
import { FinancialProduct } from '../../domain/entities/financial-product.entity';
import { GetProductsUseCase } from '../../domain/use-cases/get-products.use-case';
import { SearchProductsUseCase } from '../../domain/use-cases/search-products.use-case';
import { CreateProductUseCase } from '../../domain/use-cases/create-product.use-case';
import { UpdateProductUseCase } from '../../domain/use-cases/update-product.use-case';
import { DeleteProductUseCase } from '../../domain/use-cases/delete-product.use-case';
import { VerifyProductIdUseCase } from '../../domain/use-cases/verify-product-id.use-case';
import { LoadingService } from '../../core/utils/loading.service';
import { NotificationService } from '../../core/utils/notification.service';
import { PRODUCT_REPOSITORY } from '../../core/di/tokens';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly getProductsUseCase: GetProductsUseCase;
  private readonly searchProductsUseCase: SearchProductsUseCase;
  private readonly createProductUseCase: CreateProductUseCase;
  private readonly updateProductUseCase: UpdateProductUseCase;
  private readonly deleteProductUseCase: DeleteProductUseCase;
  readonly verifyProductIdUseCase: VerifyProductIdUseCase;
  private readonly repositoryImpl: IFinancialProductRepository;

  readonly allProducts = signal<FinancialProduct[]>([]);
  readonly searchQuery = signal('');
  readonly pageSize = signal(5);
  readonly currentPage = signal(1);

  readonly filteredProducts = computed(() => {
    const query = this.searchQuery();
    const products = this.allProducts();
    return query
      ? this.searchProductsUseCase.execute(products, query)
      : products;
  });

  readonly totalFiltered = computed(() => this.filteredProducts().length);

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.totalFiltered() / this.pageSize()))
  );

  readonly paginatedProducts = computed(() => {
    const size = this.pageSize();
    const curPage = this.currentPage();
    const start = (curPage - 1) * size;
    return this.filteredProducts().slice(start, start + size);
  });

  constructor(
    @Inject(PRODUCT_REPOSITORY) private readonly repository: IFinancialProductRepository,
    private readonly loading: LoadingService,
    private readonly notification: NotificationService
  ) {
    this.repositoryImpl = repository;
    this.getProductsUseCase = new GetProductsUseCase(repository);
    this.searchProductsUseCase = new SearchProductsUseCase();
    this.createProductUseCase = new CreateProductUseCase(repository);
    this.updateProductUseCase = new UpdateProductUseCase(repository);
    this.deleteProductUseCase = new DeleteProductUseCase(repository);
    this.verifyProductIdUseCase = new VerifyProductIdUseCase(repository);
  }

  async loadProducts(): Promise<void> {
    this.loading.show();
    try {
      const products = await this.getProductsUseCase.execute();
      this.allProducts.set(products);
      this.currentPage.set(1);
    } catch {
      this.notification.showError('Error al cargar los productos');
    } finally {
      this.loading.hide();
    }
  }

  async getProductById(id: string): Promise<FinancialProduct | null> {
    return this.repositoryImpl.getById(id);
  }

  setSearchQuery(query: string): void {
    this.searchQuery.set(query);
    this.currentPage.set(1);
  }

  setPageSize(size: number): void {
    this.pageSize.set(size);
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    this.currentPage.set(Math.max(1, Math.min(page, this.totalPages())));
  }

  async createProduct(product: FinancialProduct): Promise<boolean> {
    this.loading.show();
    try {
      await this.createProductUseCase.execute(product);
      this.notification.showSuccess('Producto creado exitosamente');
      await this.loadProducts();
      return true;
    } catch {
      this.notification.showError('Error al crear el producto');
      return false;
    } finally {
      this.loading.hide();
    }
  }

  async updateProduct(id: string, product: Partial<FinancialProduct>): Promise<boolean> {
    this.loading.show();
    try {
      await this.updateProductUseCase.execute(id, product);
      this.notification.showSuccess('Producto actualizado exitosamente');
      await this.loadProducts();
      return true;
    } catch {
      this.notification.showError('Error al actualizar el producto');
      return false;
    } finally {
      this.loading.hide();
    }
  }

  async deleteProduct(id: string): Promise<boolean> {
    this.loading.show();
    try {
      await this.deleteProductUseCase.execute(id);
      this.notification.showSuccess('Producto eliminado exitosamente');
      await this.loadProducts();
      return true;
    } catch {
      this.notification.showError('Error al eliminar el producto');
      return false;
    } finally {
      this.loading.hide();
    }
  }
}
