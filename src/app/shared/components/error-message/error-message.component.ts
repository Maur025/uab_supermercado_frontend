import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-error-message',
  standalone: true,
  imports: [MatIconModule],
  template: `<div class="error" role="alert"><mat-icon>error</mat-icon><span>{{ message }}</span></div>`,
  styles: [`.error{display:flex;align-items:center;gap:8px;border:1px solid #ffd6d6;background:#fff7f7;color:var(--color-danger);border-radius:8px;padding:12px}`]
})
export class ErrorMessageComponent {
  @Input() message = 'Ocurrio un error';
}
