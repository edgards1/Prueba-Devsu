import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { IProductDataSource } from './i-product.datasource';
import { ProductDTO } from '../mappers/product.mapper';
import { API_CONFIG } from '../../shared/constants/api.constants';

interface ApiResponse<T> {
  data: T;
  message?: string;
}

@Injectable()
export class ApiProductDataSource implements IProductDataSource {
  private readonly baseUrl = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PRODUCTS}`;

  constructor(private readonly http: HttpClient) {}

  async getAll(): Promise<ProductDTO[]> {
    const response = await firstValueFrom(this.http.get<ApiResponse<ProductDTO[]>>(this.baseUrl));
    return response.data;
  }

  async getById(id: string): Promise<ProductDTO> {
    return firstValueFrom(this.http.get<ProductDTO>(`${this.baseUrl}/${id}`));
  }

  async create(product: ProductDTO): Promise<ProductDTO> {
    const response = await firstValueFrom(this.http.post<ApiResponse<ProductDTO>>(this.baseUrl, product));
    return response.data;
  }

  async update(id: string, product: Partial<ProductDTO>): Promise<ProductDTO> {
    const response = await firstValueFrom(this.http.put<ApiResponse<ProductDTO>>(`${this.baseUrl}/${id}`, product));
    return response.data;
  }

  async delete(id: string): Promise<void> {
    await firstValueFrom(this.http.delete(`${this.baseUrl}/${id}`));
  }

  async verifyIdentifier(id: string): Promise<boolean> {
    return firstValueFrom(this.http.get<boolean>(`${this.baseUrl}/verification/${id}`));
  }
}
