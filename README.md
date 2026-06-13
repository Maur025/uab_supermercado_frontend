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

## URLs de microservicios

Configuradas en `src/environments/environment.ts`:

- organizacion: `http://localhost:3001/api`
- catalogo: `http://localhost:3002/api`
- inventario: `http://localhost:3003/api`
- compras: `http://localhost:3004/api`
- ventas: `http://localhost:3005/api`
- finanzas: `http://localhost:3006/api`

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
