import { Routes } from '@angular/router';
import { FEATURE_ENTITIES } from '../../core/config/entity-config';
import { entityRoutes } from '../../core/config/feature-routes';
import { VentaFormComponent } from './venta-form/venta-form.component';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'ventas' },
  { path: 'ventas/nuevo', component: VentaFormComponent },
  ...entityRoutes(FEATURE_ENTITIES.ventas)
] satisfies Routes;
