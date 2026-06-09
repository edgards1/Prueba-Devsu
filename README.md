# Prueba Angular Devsu - Productos Financieros

Aplicación Angular 21 para CRUD con Clean Architecture, principios SOLID, señales reactivas y CSS puro.

## Requisitos

- Node.js 20+
- Angular CLI 21 (`npm install -g @angular/cli@21`)
- Backend API corriendo en `http://localhost:3002`

## Instalación

```bash
npm install
```

## Servidor de desarrollo

```bash
ng serve
```

Navegar a `http://localhost:4200/`. La aplicación se recarga automáticamente al modificar archivos fuente.

## Build

```bash
ng build
```

Los artefactos de build se generan en `dist/`.

## Ejecutar pruebas unitarias

```bash
ng test
```

Ejecuta las pruebas con Vitest en modo watch.

## Cobertura de código

```bash
ng test --coverage --coverage-reporters html --coverage-reporters text
```

Abre el reporte HTML en: `coverage/Prueba-Angular-Devsu/index.html`

## Endpoints de la API

```typescript
BASE_URL: 'http://localhost:3002/bp'
```

### Endpoints disponibles

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/bp/products` | Obtener todos los productos |
| GET | `/bp/products/verification/:id` | Verificar si un ID existe |
| GET | `/bp/products/:id` | Obtener producto por ID |
| POST | `/bp/products` | Crear nuevo producto |
| PUT | `/bp/products/:id` | Actualizar producto |
| DELETE | `/bp/products/:id` | Eliminar producto |

## Estructura del proyecto

```
src/app/
├── domain/              # Entidades, interfaces repositorio, casos de uso
├── data/                # DataSources (HTTP), mappers, repositorio concreto
├── core/                # DI tokens, interceptors HTTP, servicios utilitarios
├── presentation/        # Páginas, componentes, servicios de UI
│   ├── pages/           # product-list, product-form
│   ├── components/      # header, search-bar, product-card, dropdown-menu,
│   │                    # confirm-modal, pagination, skeleton, error-message
│   └── services/        # ProductService
└── shared/              # Validators, constantes
```

## Funcionalidades

- **Listado** de productos financieros desde la API
- **Búsqueda** con debounce de 300ms
- **Paginación** con selector de tamaño (5, 10, 20)
- **Agregar** producto con validaciones (ID 3-10 único, nombre 5-100, descripción 10-200, fechas)
- **Editar** producto con menú contextual dropdown (ID deshabilitado)
- **Eliminar** producto con modal de confirmación
- **Skeletons** durante la carga
- **Mensajes de error** visuales por campo
- **Notificaciones** toast para éxito/error
- **Responsive design**
