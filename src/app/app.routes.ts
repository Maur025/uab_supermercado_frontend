import { Routes } from '@angular/router';
import { MainLayoutComponent } from './shared/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      { path: 'organizacion', loadChildren: () => import('./features/organizacion/organizacion.routes') },
      { path: 'catalogo', loadChildren: () => import('./features/catalogo/catalogo.routes') },
      { path: 'inventario', loadChildren: () => import('./features/inventario/inventario.routes') },
      { path: 'compras', loadChildren: () => import('./features/compras/compras.routes') },
      { path: 'ventas', loadChildren: () => import('./features/ventas/ventas.routes') },
      { path: 'finanzas', loadChildren: () => import('./features/finanzas/finanzas.routes') }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
