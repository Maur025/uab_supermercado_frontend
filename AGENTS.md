# Supermercado Frontend — Angular 17

## Checklist de Requisitos

### Frontend

- [x] **1. Estructura general** — Angular 17 standalone, routing lazy, Material Design, layout responsive (sidebar + toolbar).
- [x] **2. EntityCrud genérico** — CRUD dinámico configurable para 21 entidades con campos, relaciones y tabs por feature.
- [x] **3. Formularios especializados** — `CompraFormComponent` y `VentaFormComponent` con FormArray, auto-cálculos.
- [x] **4. Dashboard** — 6 tarjetas KPI con datos en tiempo real (productos, ventas, compras, stock bajo, CxC, CxP).
- [x] **5. Capa de datos mock** — `MockDatabase` con seed data y lógica de negocio simulada (stock, factura, CxC, CxP).
- [x] **6. Modelos TypeScript** — 21 interfaces para todas las entidades del backend.
- [x] **7. Configuración de entidades** — `ENTITY_CONFIGS` con endpoints sincronizados con backend.
- [x] **8. Integración real con API** — `useMockData: false`, llamadas HTTP reales con extracción de `{ code, data, message, pagination }`.
- [x] **9. Interceptor de errores** — Manejo centralizado de errores HTTP.
- [ ] **10. Autenticación/Autorización** — `auth.guard.ts` es stub (siempre true). No hay login, JWT ni protección de rutas.
- [x] **11. PDF de factura** — Botón "Factura PDF" en detalle de venta y en pantalla de éxito tras crear venta. Descarga vía `getInvoicePdf()` con blob response.
- [ ] **12. UI de pagos** — No hay UI especializada para pagos parciales contra CxC/CxP (solo CRUD genérico).
- [x] **13. Reportes** — Componente `RevenueReportComponent` en `/ventas/reportes/ingresos` con filtros por fecha/rango/sucursal. Incluye resumen, tabla de sucursales y detalle de ventas.
- [x] **15. Estadísticas de fidelización** — Componente `CustomerFidelityComponent` en `/ventas/clientes/:id/fidelizacion` con KPIs (compras, gasto, ticket promedio, frecuencia), sucursal preferida, producto más consumido, tabla de compras recientes y desglose por sucursal.
- [x] **14. Feedback al usuario** — Pantalla de éxito con botones para ver PDF, detalle de venta y volver al listado tras crear venta.
- [ ] **15. Testing** — Solo test por defecto (`app.component.spec.ts`), desactualizado.
- [ ] **16. Formularios de inventario** — No hay UI para inicializar stock ni transferir entre sucursales.
- [ ] **17. Formulario de movimiento** — No permite registro manual de movimientos de inventario (CRUD genérico limitado).

Frontend standalone Angular para el sistema ERP de supermercado, con generación dinámica de CRUDs vía configuración.

## Tech Stack

- **Framework:** Angular 17 (standalone components, sin NgModules)
- **UI:** Angular Material (MatSidenav, MatTable, MatFormField, MatDialog, etc.)
- **Forms:** ReactiveFormsModule con FormArray para detalles de compra/venta
- **HTTP:** Angular HttpClient con functional interceptor
- **Estilos:** SCSS
- **Target:** ES2022, Strict Mode

## Estructura

```
src/
├── environments/              # Config por entorno (apiBaseUrl, useMockData)
│   ├── environment.ts
│   └── environment.development.ts
├── app/
│   ├── app.config.ts          # Providers globales (HttpClient, Router, Animations)
│   ├── app.routes.ts          # Rutas raíz con MainLayout
│   ├── core/
│   │   ├── config/
│   │   │   ├── entity-config.ts      # Definición de 21 entidades (campos, endpoints, relaciones)
│   │   │   └── feature-routes.ts     # Generador de rutas CRUD estándar
│   │   ├── guards/
│   │   │   └── auth.guard.ts         # Placeholder (siempre true)
│   │   ├── interceptors/
│   │   │   └── error.interceptor.ts  # Interceptor funcional de errores HTTP
│   │   ├── models/
│   │   │   └── supermercado.models.ts # Interfaces TypeScript para todas las entidades
│   │   └── services/
│   │       ├── entity-api.service.ts  # Servicio único de datos (mock o real según flag)
│   │       └── mock-data.ts           # Seed data para desarrollo offline
│   ├── features/
│   │   ├── dashboard/         # Vista resumen con totales
│   │   ├── organizacion/      # Sucursales, cargos, empleados, usuarios
│   │   ├── catalogo/          # Categorías, unidades, productos
│   │   ├── inventario/        # Stock, movimientos, kardex
│   │   ├── compras/           # Proveedores, compras (con CompraForm/CompraDetail custom)
│   │   ├── ventas/            # Clientes, ventas (con VentaForm/VentaDetail custom)
│   │   └── finanzas/          # CxC, CxP, pagos cliente/proveedor
│   └── shared/
│       ├── components/        # EntityCrud (genérico), ConfirmDialog, ErrorMessage, Loading
│       └── layout/            # MainLayout (sidebar + toolbar responsiva)
```

## Sistema de Configuración de Entidades

El 80% de la UI se genera dinámicamente desde `ENTITY_CONFIGS` en `entity-config.ts`. Cada entidad define:

```typescript
{
  key: 'sucursales',
  title: 'Sucursales',
  feature: 'organizacion',
  endpoint: `${api}/organizaciones/sucursales`,  // URL del backend
  idKey: 'id_sucursal',     // Primary key
  displayKey: 'nombre',     // Campo para mostrar en selects
  fields: [                 // Metadatos para formularios y tablas
    { key: 'nombre', label: 'Nombre', type: 'text', required: true },
    { key: 'ciudad', label: 'Ciudad', type: 'text', required: true },
    { key: 'estado', label: 'Estado', type: 'select', options: ['ACTIVO', 'INACTIVO'] }
  ]
}
```

Las relaciones entre entidades se manejan con `field.relation` (ej: `id_sucursal` → `'sucursales'`), lo que permite cargar options en selects dinámicamente.

## EntityApiService — Servicio único de datos

Inyectado en toda la app. Cada método (`list`, `get`, `create`, `update`, `delete`) verifica `environment.useMockData`:

- **`true`** → opera sobre `mockDb` (deep-clone de `MOCK_DATA`) con `delay()` simulando latencia
- **`false`** → llama al backend real vía `HttpClient` usando `ENTITY_CONFIGS[entityKey].endpoint`

La lógica de negocio de compras y ventas (stock, movimientos, cuentas por cobrar/pagar) está **duplicada** en mock mode dentro del servicio.

## Conexión al Backend

```typescript
// environments/environment.ts
export const environment = {
  production: false,
  apiBaseUrl: "http://localhost:7800/api", // Gateway de microservicios
  useMockData: false, // false = usa APIs reales
};
```

El gateway (`erp-gateway`) corre en puerto 7800 y proxy a los microservicios internos.

## Componentes Custom

**CompraFormComponent** y **VentaFormComponent** extienden el CRUD genérico con:

- `FormArray` para ingreso dinámico de múltiples productos
- Auto-cálculo de subtotales y totales
- Lógica condicional (cliente requerido solo en crédito)
- Integración con facturación

## Comandos

```bash
npm start        # ng serve (puerto 4200)
npm run build    # ng build
npm test         # ng test (Karma)
```

## Routing

Las features usan lazy loading con rutas generadas por `entityRoutes()`:

```
/dashboard
/organizacion/sucursales
/organizacion/cargos
/organizacion/empleados
/organizacion/usuarios
/catalogo/categorias
/catalogo/unidades
/catalogo/productos
/inventario/inventarios
/inventario/movimientos
/compras/proveedores
/compras/compras          (+ /nuevo, /:id, /:id/editar)
/ventas/clientes
/ventas/ventas            (+ /nuevo, /:id, /:id/editar)
/finanzas/cxc
/finanzas/pagos-cliente
/finanzas/cuentas-por-pagar
/finanzas/pagos-proveedores
```

## Requisitos

1. Debemos sincronizar el frontend segun los endpoints que el backend tiene disponible, me gusta el mock pero cambia a que se use la conexión http al backend por defecto.

2. Adapta las respuestas que recibas, pero por defecto deberían llegar de esta forma:

```JSON
{
  "code": 200,
  "data": {}, // []
  "message": "string",
  "pagination": {
    "count": 10,
    "pages": 1
  }
}
```
