import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { EntityApiService } from '../../../core/services/entity-api.service';
import { ErrorMessageComponent } from '../../../shared/components/error-message/error-message.component';

@Component({
  selector: 'app-compra-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatButtonModule, MatCardModule, MatCheckboxModule, MatFormFieldModule, MatIconModule, MatInputModule, MatSelectModule, ErrorMessageComponent],
  templateUrl: './compra-form.component.html',
  styleUrl: './compra-form.component.scss'
})
export class CompraFormComponent implements OnInit {
  proveedores: any[] = [];
  sucursales: any[] = [];
  usuarios: any[] = [];
  productos: any[] = [];
  error = '';
  saving = false;

  form = this.fb.group({
    id_proveedor: ['', Validators.required],
    id_sucursal: ['', Validators.required],
    id_usuario: ['', Validators.required],
    fecha_compra: [new Date().toISOString().slice(0, 10), Validators.required],
    tipo_pago: ['CONTADO', Validators.required],
    crear_cxp: [false],
    estado: ['REGISTRADA', Validators.required],
    detalles: this.fb.array([])
  });

  constructor(private fb: FormBuilder, private api: EntityApiService, private router: Router) {}

  get detalles(): FormArray { return this.form.get('detalles') as FormArray; }
  get subtotal(): number { return this.detalles.controls.reduce((sum, control) => sum + Number(control.get('subtotal')?.value || 0), 0); }
  get total(): number { return this.subtotal; }

  ngOnInit(): void {
    forkJoin({
      proveedores: this.api.list('proveedores'),
      sucursales: this.api.list('sucursales'),
      usuarios: this.api.list('usuarios'),
      productos: this.api.list('productos')
    }).subscribe({
      next: (data) => {
        Object.assign(this, data);
        this.addDetalle();
      },
      error: (error) => this.error = error.message || 'No se pudieron cargar los datos'
    });
  }

  addDetalle(): void {
    const group = this.fb.group({
      id_producto: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      precio_compra: [0, [Validators.required, Validators.min(0)]],
      subtotal: [{ value: 0, disabled: true }]
    });
    group.valueChanges.subscribe(() => group.get('subtotal')?.setValue(Number(group.get('cantidad')?.value || 0) * Number(group.get('precio_compra')?.value || 0), { emitEvent: false }));
    this.detalles.push(group);
  }

  removeDetalle(index: number): void {
    this.detalles.removeAt(index);
  }

  submit(): void {
    if (this.form.invalid || this.detalles.length === 0) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    const raw = this.form.getRawValue();
    const payload = { ...raw, subtotal: this.subtotal, total: this.total };
    this.api.create('compras', payload).subscribe({
      next: (compra: any) => {
        if (raw.tipo_pago === 'CREDITO' && raw.crear_cxp) {
          this.api.create('cxp', { id_compra: compra.id_compra, id_proveedor: raw.id_proveedor, monto_total: this.total, monto_pagado: 0, saldo: this.total, fecha_registro: raw.fecha_compra, estado: 'PENDIENTE' }).subscribe();
        }
        this.router.navigate(['/compras/compras']);
      },
      error: (error) => {
        this.saving = false;
        this.error = error.message || 'No se pudo registrar la compra';
      }
    });
  }
}
