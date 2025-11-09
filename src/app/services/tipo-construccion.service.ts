import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface TipoConstruccion {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  complejidad: 'baja' | 'media' | 'alta';
  tiempoEstimado: number; // en días
  costoBase: number;
  materialesRequeridos: string[];
  normativas: string[];
  activo: boolean;
  fechaCreacion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TipoConstruccionService {
  private apiUrl = `${environment.apiUrl}/tipo-construccion`;

  constructor(private http: HttpClient) {}

  getTiposConstruccion(): Observable<TipoConstruccion[]> {
    return this.http.get<TipoConstruccion[]>(this.apiUrl);
  }

  getTipoConstruccion(id: number): Observable<TipoConstruccion> {
    return this.http.get<TipoConstruccion>(`${this.apiUrl}/${id}`);
  }

  createTipoConstruccion(tipo: Omit<TipoConstruccion, 'id'>): Observable<TipoConstruccion> {
    return this.http.post<TipoConstruccion>(this.apiUrl, tipo);
  }

  updateTipoConstruccion(id: number, tipo: Partial<TipoConstruccion>): Observable<TipoConstruccion> {
    return this.http.put<TipoConstruccion>(`${this.apiUrl}/${id}`, tipo);
  }

  deleteTipoConstruccion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}