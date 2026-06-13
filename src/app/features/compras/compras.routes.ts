import { Routes } from '@angular/router';
import { FEATURE_ENTITIES } from '../../core/config/entity-config';
import { entityRoutes } from '../../core/config/feature-routes';
import { CompraFormComponent } from './compra-form/compra-form.component';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'compras' },
  { path: 'compras/nuevo', component: CompraFormComponent },
  ...entityRoutes(FEATURE_ENTITIES.compras)
] satisfies Routes;
