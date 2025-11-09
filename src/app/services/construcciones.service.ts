import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Construccion {
  id: number;
  nombre: string;
  direccion: string;
  tipoConstruccion: string;
  fechaInicio: string;
  fechaFinEstimada: string;
  fechaFinReal?: string;
  presupuesto: number;
  costoActual: number;
  estado: 'planificada' | 'en_progreso' | 'completada' | 'cancelada';
  arquitecto: string;
  cliente: string;
  porcentajeCompletado: number;
}

@Injectable({
  providedIn: 'root'
})
export class ConstruccionesService {
  private apiUrl = `${environment.apiUrl}/construcciones`;

  constructor(private http: HttpClient) {}

  getConstrucciones(): Observable<Construccion[]> {
    return this.http.get<Construccion[]>(this.apiUrl);
  }

  getConstruccion(id: number): Observable<Construccion> {
    return this.http.get<Construccion>(`${this.apiUrl}/${id}`);
  }

  createConstruccion(construccion: Omit<Construccion, 'id'>): Observable<Construccion> {
    return this.http.post<Construccion>(this.apiUrl, construccion);
  }

  updateConstruccion(id: number, construccion: Partial<Construccion>): Observable<Construccion> {
    return this.http.put<Construccion>(`${this.apiUrl}/${id}`, construccion);
  }

  deleteConstruccion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}