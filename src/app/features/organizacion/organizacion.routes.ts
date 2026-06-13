import { Routes } from '@angular/router';
import { FEATURE_ENTITIES } from '../../core/config/entity-config';
import { entityRoutes } from '../../core/config/feature-routes';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'sucursales' },
  ...entityRoutes(FEATURE_ENTITIES.organizacion)
] satisfies Routes;
