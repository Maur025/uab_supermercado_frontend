import { Routes } from '@angular/router';
import { FEATURE_ENTITIES } from '../../core/config/entity-config';
import { entityRoutes } from '../../core/config/feature-routes';
import { EntityCrudComponent } from '../../shared/components/entity-crud/entity-crud.component';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'inventarios' },
  ...entityRoutes(FEATURE_ENTITIES.inventario),
  { path: 'kardex', component: EntityCrudComponent, data: { entity: 'movimientos', mode: 'list' } }
] satisfies Routes;
