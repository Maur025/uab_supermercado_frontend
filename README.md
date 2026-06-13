# Supermercado Front

Frontend Angular 17 para un sistema de supermercado con microservicios por dominio.

## Stack

- Angular standalone components
- Angular Router con lazy loading por feature
- Reactive Forms
- HttpClient con `provideHttpClient()`
- Angular Material
- Servicios HTTP por entidad
- Modelos TypeScript en `src/app/core/models`

## API Gateway

Configuradas en `src/environments/environment.ts`:

- API Gateway: `http://localhost:3000/api`

El frontend no consume directamente los puertos de los microservicios. Todas las entidades usan rutas bajo el Gateway, por ejemplo:

- `GET /organizacion/sucursales`
- `GET /catalogo/productos`
- `GET /inventario/stock`
- `GET /compras/compras`
- `GET /ventas/facturas`
- `GET /finanzas/cuentas-por-cobrar`

## Datos mock

Mientras el backend real no este listo, la app usa datos en memoria desde `src/app/core/services/mock-data.ts`.

Para consumir el API Gateway real, cambiar en `src/environments/environment.ts`:

```ts
useMockData: false
```

## Ejecutar

```bash
npm install
npm start
```

Abrir `http://localhost:4200/`.

## Build

```bash
npm run build
```

## Estructura principal

- `src/app/core`: servicios, modelos, guards, interceptors y configuracion de entidades.
- `src/app/shared`: layout y componentes reutilizables de CRUD, loading, errores y confirmacion.
- `src/app/features`: dashboard y features de organizacion, catalogo, inventario, compras, ventas y finanzas.

Las pantallas CRUD se generan desde `src/app/core/config/entity-config.ts`. Las compras y ventas tienen formularios propios para agregar multiples productos, calcular subtotales y total, y crear CXP/CXC cuando corresponde.
