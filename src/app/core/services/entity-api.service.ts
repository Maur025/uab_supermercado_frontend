import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { ENTITY_CONFIGS, EntityConfig } from '../config/entity-config';

@Injectable({ providedIn: 'root' })
export class EntityApiService {
  constructor(private http: HttpClient) {}

  config(entityKey: string): EntityConfig {
    const config = ENTITY_CONFIGS[entityKey];
    if (!config) {
      throw new Error(`Entidad no configurada: ${entityKey}`);
    }
    return config;
  }

  list<T = any>(entityKey: string): Observable<T[]> {
    return this.http.get<T[]>(this.config(entityKey).endpoint).pipe(catchError(this.handleError));
  }

  get<T = any>(entityKey: string, id: number | string): Observable<T> {
    return this.http.get<T>(`${this.config(entityKey).endpoint}/${id}`).pipe(catchError(this.handleError));
  }

  create<T = any>(entityKey: string, payload: Partial<T>): Observable<T> {
    return this.http.post<T>(this.config(entityKey).endpoint, payload).pipe(catchError(this.handleError));
  }

  update<T = any>(entityKey: string, id: number | string, payload: Partial<T>): Observable<T> {
    return this.http.put<T>(`${this.config(entityKey).endpoint}/${id}`, payload).pipe(catchError(this.handleError));
  }

  delete(entityKey: string, id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.config(entityKey).endpoint}/${id}`).pipe(catchError(this.handleError));
  }

  generateFactura(payload: any): Observable<any> {
    return this.http.post(`${ENTITY_CONFIGS['facturas'].endpoint}/generar`, payload).pipe(catchError(this.handleError));
  }

  private handleError(error: unknown) {
    console.error(error);
    return throwError(() => error);
  }
}
