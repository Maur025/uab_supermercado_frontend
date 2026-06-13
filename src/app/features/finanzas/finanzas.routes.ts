import { Routes } from '@angular/router';
import { FEATURE_ENTITIES } from '../../core/config/entity-config';
import { entityRoutes } from '../../core/config/feature-routes';
import { EntityCrudComponent } from '../../shared/components/entity-crud/entity-crud.component';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'cxc' },
  { path: 'cuentas-por-pagar', component: EntityCrudComponent, data: { entity: 'finanzas_cxp', mode: 'list' } },
  { path: 'cuentas-por-pagar/nuevo', component: EntityCrudComponent, data: { entity: 'finanzas_cxp', mode: 'new' } },
  { path: 'cuentas-por-pagar/:id', component: EntityCrudComponent, data: { entity: 'finanzas_cxp', mode: 'detail' } },
  { path: 'cuentas-por-pagar/:id/editar', component: EntityCrudComponent, data: { entity: 'finanzas_cxp', mode: 'edit' } },
  { path: 'pagos-proveedores', component: EntityCrudComponent, data: { entity: 'finanzas_pagos_proveedor', mode: 'list' } },
  { path: 'pagos-proveedores/nuevo', component: EntityCrudComponent, data: { entity: 'finanzas_pagos_proveedor', mode: 'new' } },
  { path: 'pagos-proveedores/:id', component: EntityCrudComponent, data: { entity: 'finanzas_pagos_proveedor', mode: 'detail' } },
  { path: 'pagos-proveedores/:id/editar', component: EntityCrudComponent, data: { entity: 'finanzas_pagos_proveedor', mode: 'edit' } },
  { path: 'pagos-clientes', component: EntityCrudComponent, data: { entity: 'pagos_cliente', mode: 'list' } },
  { path: 'pagos-clientes/nuevo', component: EntityCrudComponent, data: { entity: 'pagos_cliente', mode: 'new' } },
  { path: 'pagos-clientes/:id', component: EntityCrudComponent, data: { entity: 'pagos_cliente', mode: 'detail' } },
  { path: 'pagos-clientes/:id/editar', component: EntityCrudComponent, data: { entity: 'pagos_cliente', mode: 'edit' } },
  ...entityRoutes(FEATURE_ENTITIES.finanzas)
] satisfies Routes;
