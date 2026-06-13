import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, delay, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ENTITY_CONFIGS, EntityConfig } from '../config/entity-config';
import { MOCK_DATA, MockDatabase } from './mock-data';

@Injectable({ providedIn: 'root' })
export class EntityApiService {
  private mockDb: MockDatabase = structuredClone(MOCK_DATA);

  constructor(private http: HttpClient) {}

  config(entityKey: string): EntityConfig {
    const config = ENTITY_CONFIGS[entityKey];
    if (!config) {
      throw new Error(`Entidad no configurada: ${entityKey}`);
    }
    return config;
  }

  list<T = any>(entityKey: string): Observable<T[]> {
    if (environment.useMockData) {
      return of(this.clone(this.table(entityKey)) as T[]).pipe(delay(180));
    }
    return this.http.get<T[]>(this.config(entityKey).endpoint).pipe(catchError(this.handleError));
  }

  get<T = any>(entityKey: string, id: number | string): Observable<T> {
    if (environment.useMockData) {
      const config = this.config(entityKey);
      const item = this.table(entityKey).find((row) => String(row[config.idKey]) === String(id));
      return item ? of(this.clone(item) as T).pipe(delay(120)) : throwError(() => new Error('Registro no encontrado'));
    }
    return this.http.get<T>(`${this.config(entityKey).endpoint}/${id}`).pipe(catchError(this.handleError));
  }

  create<T = any>(entityKey: string, payload: Partial<T>): Observable<T> {
    if (environment.useMockData) {
      const config = this.config(entityKey);
      const table = this.table(entityKey);
      const nextId = Math.max(0, ...table.map((row) => Number(row[config.idKey]) || 0)) + 1;
      const item = { ...payload, [config.idKey]: (payload as any)[config.idKey] ?? nextId };
      table.push(item);
      return of(this.clone(item) as T).pipe(delay(180));
    }
    return this.http.post<T>(this.config(entityKey).endpoint, payload).pipe(catchError(this.handleError));
  }

  update<T = any>(entityKey: string, id: number | string, payload: Partial<T>): Observable<T> {
    if (environment.useMockData) {
      const config = this.config(entityKey);
      const table = this.table(entityKey);
      const index = table.findIndex((row) => String(row[config.idKey]) === String(id));
      if (index < 0) return throwError(() => new Error('Registro no encontrado'));
      table[index] = { ...table[index], ...payload, [config.idKey]: table[index][config.idKey] };
      return of(this.clone(table[index]) as T).pipe(delay(180));
    }
    return this.http.put<T>(`${this.config(entityKey).endpoint}/${id}`, payload).pipe(catchError(this.handleError));
  }

  delete(entityKey: string, id: number | string): Observable<void> {
    if (environment.useMockData) {
      const config = this.config(entityKey);
      this.mockDb[entityKey] = this.table(entityKey).filter((row) => String(row[config.idKey]) !== String(id));
      return of(undefined).pipe(delay(120));
    }
    return this.http.delete<void>(`${this.config(entityKey).endpoint}/${id}`).pipe(catchError(this.handleError));
  }

  generateFactura(payload: any): Observable<any> {
    if (environment.useMockData) {
      const venta = this.table('ventas').find((item) => item.id_venta === payload.id_venta);
      if (!venta) return throwError(() => new Error('Venta no encontrada'));
      const cliente = this.table('clientes').find((item) => item.id_cliente === venta.id_cliente);
      return this.create('facturas', {
        id_venta: venta.id_venta,
        numero_factura: `F-${String(this.table('facturas').length + 1).padStart(4, '0')}`,
        fecha_emision: new Date().toISOString().slice(0, 10),
        nit_cliente: cliente?.nit_ci || 'S/N',
        razon_social_cliente: cliente ? `${cliente.nombres} ${cliente.apellidos}` : 'Consumidor final',
        subtotal: venta.subtotal,
        impuesto: Number((venta.total * 0.13).toFixed(2)),
        total: Number((venta.total * 1.13).toFixed(2)),
        estado: 'EMITIDA'
      });
    }
    return this.http.post(`${ENTITY_CONFIGS['facturas'].endpoint}/generar`, payload).pipe(catchError(this.handleError));
  }

  isMockEnabled(): boolean {
    return environment.useMockData;
  }

  private table(entityKey: string): any[] {
    this.config(entityKey);
    this.mockDb[entityKey] ??= [];
    return this.mockDb[entityKey];
  }

  private clone<T>(value: T): T {
    return structuredClone(value);
  }

  private handleError(error: unknown) {
    console.error(error);
    return throwError(() => error);
  }
}
