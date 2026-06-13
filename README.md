# Supermercado Front

Frontend Angular 17 para un sistema de supermercado. La app esta preparada para consumir un API Gateway, pero actualmente trabaja con datos mock en memoria porque el backend real aun no esta listo.

## Stack

- Angular 17
- Standalone components
- Angular Router con lazy loading por feature
- Reactive Forms
- HttpClient con `provideHttpClient()`
- Angular Material + CDK
- SCSS
- Arquitectura por `core`, `shared` y `features`

## Ejecutar

```bash
npm install
npm start
```

Abrir:

```text
http://localhost:4200/
```

## Build

```bash
npm run build
```

## API Gateway

La configuracion esta en `src/environments/environment.ts`:

```ts
apiBaseUrl: 'http://localhost:3000/api',
useMockData: true
```

El frontend no consume directamente los puertos de los microservicios. Cuando `useMockData` sea `false`, los servicios HTTP usan rutas bajo el Gateway:

- `/organizacion/sucursales`
- `/organizacion/cargos`
- `/organizacion/empleados`
- `/organizacion/usuarios`
- `/catalogo/productos`
- `/catalogo/categorias`
- `/catalogo/unidades-medida`
- `/inventario/stock`
- `/inventario/movimientos`
- `/compras/proveedores`
- `/compras/compras`
- `/compras/cuentas-por-pagar`
- `/compras/pagos-proveedor`
- `/ventas/clientes`
- `/ventas/ventas`
- `/ventas/facturas`
- `/finanzas/cuentas-por-cobrar`
- `/finanzas/pagos-clientes`
- `/finanzas/cuentas-por-pagar`
- `/finanzas/pagos-proveedores`

## Datos Mock

Mientras el backend real no este listo, la app usa datos en memoria desde:

```text
src/app/core/services/mock-data.ts
```

La logica mock esta en:

```text
src/app/core/services/entity-api.service.ts
```

Para consumir el API Gateway real, cambiar:

```ts
useMockData: false
```

Nota: los datos mock se reinician al recargar la pagina porque viven en memoria.

## Funcionalidad Actual

### Catalogo

- CRUD de categorias.
- CRUD de unidades de medida.
- CRUD de productos.

### Compras

- Pantalla **Nueva compra** en `/compras/compras/nuevo`.
- Seleccion de proveedor, sucursal, usuario y tipo de pago.
- Agregado de multiples productos con cantidad y precio de compra.
- Calculo automatico de subtotal y total.
- Al guardar una compra:
  - crea la compra;
  - crea los detalles de compra;
  - incrementa inventario por sucursal/producto;
  - registra movimiento de inventario tipo `ENTRADA`;
  - si es `CREDITO`, crea una cuenta por pagar al proveedor.
- El boton de ojo y lapiz en compras muestra/edita la compra completa, incluyendo todos sus productos.

### Ventas

- Pantalla **Nueva venta** en `/ventas/ventas/nuevo`.
- Seleccion de cliente, sucursal, usuario y tipo de pago.
- Agregado de multiples productos con cantidad y precio de venta.
- Calculo automatico de subtotal, descuento y total.
- En ventas a credito, el cliente es obligatorio.
- Al guardar una venta:
  - valida stock disponible;
  - crea la venta;
  - crea los detalles de venta;
  - disminuye inventario por sucursal/producto;
  - registra movimiento de inventario tipo `SALIDA`;
  - si es `CREDITO`, crea una cuenta por cobrar.
- El boton de ojo y lapiz en ventas muestra/edita la venta completa, incluyendo todos sus productos.

### Inventario

Inventario es un reporte operativo, no un CRUD manual.

- No permite crear inventarios desde la UI.
- No permite editar/eliminar filas de inventario desde la UI.
- Muestra compras, ventas y stock actual por sucursal/producto.
- Las compras suben stock.
- Las ventas bajan stock.

### Finanzas

Finanzas muestra informacion generada por compras y ventas.

- Cuentas por cobrar: generadas por ventas a credito.
- Cuentas por pagar: generadas por compras a credito.
- Pagos de clientes y pagos a proveedores se muestran como vistas operativas.
- No se muestra boton **Crear** para cuentas o pagos financieros porque no deben nacer como registros sueltos.

## Navegacion y UI

- Layout principal con sidebar y topbar.
- Sidebar morado con paleta visual definida en `src/styles.scss`.
- En pantallas pequenas, el sidebar se oculta y aparece un boton hamburguesa.
- Cada feature tiene pestañas internas para navegar sus secciones.

## Estructura Principal

```text
src/app/
  core/
    config/
    guards/
    interceptors/
    models/
    services/
  shared/
    components/
    layout/
  features/
    catalogo/
    compras/
    dashboard/
    finanzas/
    inventario/
    organizacion/
    ventas/
```

## Archivos Clave

- `src/app/core/config/entity-config.ts`: configuracion de entidades, campos, relaciones y endpoints.
- `src/app/core/services/entity-api.service.ts`: acceso HTTP y comportamiento mock.
- `src/app/core/services/mock-data.ts`: datos de prueba.
- `src/app/shared/components/entity-crud`: CRUD generico.
- `src/app/features/compras/compra-form`: formulario de nueva compra.
- `src/app/features/compras/compra-detail`: detalle/edicion completa de compra.
- `src/app/features/ventas/venta-form`: formulario de nueva venta.
- `src/app/features/ventas/venta-detail`: detalle/edicion completa de venta.
