import { Routes } from '@angular/router';
import { EntityCrudComponent } from '../../shared/components/entity-crud/entity-crud.component';

export function entityRoutes(entities: readonly string[]): Routes {
  return entities.flatMap((entity) => [
    { path: entity, component: EntityCrudComponent, data: { entity, mode: 'list' } },
    { path: `${entity}/nuevo`, component: EntityCrudComponent, data: { entity, mode: 'new' } },
    { path: `${entity}/:id`, component: EntityCrudComponent, data: { entity, mode: 'detail' } },
    { path: `${entity}/:id/editar`, component: EntityCrudComponent, data: { entity, mode: 'edit' } }
  ]);
}
