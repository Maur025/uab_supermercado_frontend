import { Routes } from '@angular/router';
import { FEATURE_ENTITIES } from '../../core/config/entity-config';
import { entityRoutes } from '../../core/config/feature-routes';
import { CompraDetailComponent } from './compra-detail/compra-detail.component';
import { CompraFormComponent } from './compra-form/compra-form.component';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'compras' },
  { path: 'compras/nuevo', component: CompraFormComponent },
  { path: 'compras/:id', component: CompraDetailComponent, data: { mode: 'detail' } },
  { path: 'compras/:id/editar', component: CompraDetailComponent, data: { mode: 'edit' } },
  ...entityRoutes(FEATURE_ENTITIES.compras)
] satisfies Routes;
