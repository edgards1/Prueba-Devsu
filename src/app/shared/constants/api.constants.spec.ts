import { API_CONFIG, VALIDATION_MESSAGES, PAGE_SIZES, DEBOUNCE_TIME } from './api.constants';

describe('API_CONFIG', () => {
  it('should have base URL defined', () => {
    expect(API_CONFIG.BASE_URL).toBe('http://localhost:3002/bp');
  });

  it('should have products endpoint', () => {
    expect(API_CONFIG.ENDPOINTS.PRODUCTS).toBe('/products');
  });
});

describe('VALIDATION_MESSAGES', () => {
  it('should format required message', () => {
    expect(VALIDATION_MESSAGES.REQUIRED('id')).toBe('Este campo es requerido');
  });

  it('should format min length message', () => {
    expect(VALIDATION_MESSAGES.MIN_LENGTH(5)).toBe('debe tener al menos 5 caracteres');
  });

  it('should format max length message', () => {
    expect(VALIDATION_MESSAGES.MAX_LENGTH(100)).toBe('debe tener máximo 100 caracteres');
  });
});

describe('PAGE_SIZES', () => {
  it('should have correct page sizes', () => {
    expect(PAGE_SIZES).toEqual([5, 10, 20]);
  });
});

describe('DEBOUNCE_TIME', () => {
  it('should be 300ms', () => {
    expect(DEBOUNCE_TIME).toBe(300);
  });
});
