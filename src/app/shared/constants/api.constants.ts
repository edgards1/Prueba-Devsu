export const API_CONFIG = {
  BASE_URL: 'http://localhost:3002/bp',
  ENDPOINTS: {
    PRODUCTS: '/products',
  },
} as const;

export const VALIDATION_MESSAGES = {
  INVALID: (field: string) => `${field} no válido!`,
  REQUIRED: (field: string) => `Este campo es requerido`,
  MIN_LENGTH: (min: number) => `debe tener al menos ${min} caracteres`,
  MAX_LENGTH: (max: number) => `debe tener máximo ${max} caracteres`,
  DATE_RELEASE: 'La fecha debe ser igual o mayor a la fecha actual',
  DATE_REVISION: 'La fecha debe ser exactamente un año posterior a la fecha de liberación',
  ID_EXISTS: 'El ID ya existe',
  NETWORK_ERROR: 'Error de conexión. Intente nuevamente.',
} as const;

export const PAGE_SIZES = [5, 10, 20] as const;
export const DEBOUNCE_TIME = 300;
