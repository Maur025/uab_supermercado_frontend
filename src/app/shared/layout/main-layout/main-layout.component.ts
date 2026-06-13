import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, MatSidenavModule, MatToolbarModule, MatIconModule, MatListModule, MatButtonModule],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  nav = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Organizacion', icon: 'business', route: '/organizacion' },
    { label: 'Catalogo', icon: 'inventory_2', route: '/catalogo' },
    { label: 'Inventario', icon: 'warehouse', route: '/inventario' },
    { label: 'Compras', icon: 'shopping_cart', route: '/compras' },
    { label: 'Ventas', icon: 'point_of_sale', route: '/ventas' },
    { label: 'Finanzas', icon: 'payments', route: '/finanzas' }
  ];
}
