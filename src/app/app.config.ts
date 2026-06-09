import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { httpErrorInterceptor } from './core/interceptors/http-error.interceptor';
import { ApiProductDataSource } from './data/datasources/api-product.datasource';
import { FinancialProductRepository } from './data/repositories/financial-product.repository';
import { PRODUCT_DATASOURCE, PRODUCT_REPOSITORY } from './core/di/tokens';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([httpErrorInterceptor])),
    { provide: PRODUCT_DATASOURCE, useClass: ApiProductDataSource },
    { provide: PRODUCT_REPOSITORY, useClass: FinancialProductRepository },
  ],
};
