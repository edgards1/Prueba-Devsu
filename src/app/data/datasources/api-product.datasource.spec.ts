import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiProductDataSource } from './api-product.datasource';
import { API_CONFIG } from '../../shared/constants/api.constants';

describe('ApiProductDataSource', () => {
  let dataSource: ApiProductDataSource;
  let httpMock: HttpTestingController;
  const baseUrl = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PRODUCTS}`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiProductDataSource],
    });
    dataSource = TestBed.inject(ApiProductDataSource);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch all products', async () => {
    const mockResponse = {
      data: [
        { id: '1', name: 'Product 1', description: 'Desc 1', logo: 'logo1.png', date_release: '2023-01-01', date_revision: '2024-01-01' },
      ],
    };

    const promise = dataSource.getAll();
    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    const result = await promise;
    expect(result).toEqual(mockResponse.data);
  });

  it('should get product by id', async () => {
    const mockProduct = { id: '1', name: 'Product 1', description: 'Desc 1', logo: 'logo1.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01') };

    const promise = dataSource.getById('1');
    const req = httpMock.expectOne(`${baseUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockProduct);

    const result = await promise;
    expect(result).toEqual(mockProduct);
  });

  it('should create a product', async () => {
    const newProduct = { id: 'new', name: 'New', description: 'New desc', logo: 'logo.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01') };
    const mockResponse = { data: newProduct, message: 'Product added successfully' };

    const promise = dataSource.create(newProduct);
    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newProduct);
    req.flush(mockResponse);

    const result = await promise;
    expect(result).toEqual(newProduct);
  });

  it('should update a product', async () => {
    const update = { name: 'Updated' };
    const updatedProduct = { id: '1', name: 'Updated', description: 'Desc', logo: 'logo.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01') };
    const mockResponse = { data: updatedProduct, message: 'Product updated successfully' };

    const promise = dataSource.update('1', update);
    const req = httpMock.expectOne(`${baseUrl}/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(update);
    req.flush(mockResponse);

    const result = await promise;
    expect(result).toEqual(updatedProduct);
  });

  it('should delete a product', async () => {
    const promise = dataSource.delete('1');
    const req = httpMock.expectOne(`${baseUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'Product removed successfully' });

    await promise;
  });

  it('should verify identifier', async () => {
    const promise = dataSource.verifyIdentifier('test-id');
    const req = httpMock.expectOne(`${baseUrl}/verification/test-id`);
    expect(req.request.method).toBe('GET');
    req.flush(true);

    const result = await promise;
    expect(result).toBe(true);
  });

  it('should return false when identifier does not exist', async () => {
    const promise = dataSource.verifyIdentifier('nonexistent');
    const req = httpMock.expectOne(`${baseUrl}/verification/nonexistent`);
    req.flush(false);

    const result = await promise;
    expect(result).toBe(false);
  });
});
