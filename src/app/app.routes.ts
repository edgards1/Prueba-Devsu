import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./presentation/pages/product-list/product-list.component').then(
        (m) => m.ProductListPage
      ),
  },
  {
    path: 'products/add',
    loadComponent: () =>
      import('./presentation/pages/product-form/product-form.component').then(
        (m) => m.ProductFormPage
      ),
  },
  {
    path: 'products/edit/:id',
    loadComponent: () =>
      import('./presentation/pages/product-form/product-form.component').then(
        (m) => m.ProductFormPage
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
