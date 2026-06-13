import { Component, Input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  template: `<div class="loading"><mat-spinner diameter="34"></mat-spinner><span>{{ text }}</span></div>`,
  styles: [`.loading{display:flex;align-items:center;gap:12px;padding:24px;color:var(--color-muted)}`]
})
export class LoadingComponent {
  @Input() text = 'Cargando...';
}
