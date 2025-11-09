import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Solicitud {
  id: number;
  cliente: string;
  email: string;
  telefono: string;
  tipoSolicitud: string;
  descripcion: string;
  fechaSolicitud: string;
  fechaEstimadaRespuesta: string;
  estado: 'pendiente' | 'en_revision' | 'aprobada' | 'rechazada' | 'completada';
  prioridad: 'baja' | 'media' | 'alta' | 'urgente';
  asignadoA?: string;
  notas?: string;
  documentos?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class SolicitudesService {
  private apiUrl = `${environment.apiUrl}/solicitudes`;

  constructor(private http: HttpClient) {}

  getSolicitudes(): Observable<Solicitud[]> {
    return this.http.get<Solicitud[]>(`${this.apiUrl}/all`);
  }

  getSolicitud(id: number): Observable<Solicitud> {
    return this.http.get<Solicitud>(`${this.apiUrl}/${id}`);
  }

  createSolicitud(solicitud: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, solicitud);
  }

  updateSolicitud(id: number, solicitud: Partial<Solicitud>): Observable<Solicitud> {
    return this.http.put<Solicitud>(`${this.apiUrl}/${id}`, solicitud);
  }

  deleteSolicitud(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}