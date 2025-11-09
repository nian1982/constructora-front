import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Material {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  unidad: string;
  stock: number;
  categoria: string;
  proveedor?: string;
  fechaCreacion?: string;
  activo?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MaterialesService {
  private apiUrl = `${environment.apiUrl}/materiales`;

  constructor(private http: HttpClient) {}

  getMateriales(): Observable<Material[]> {
    return this.http.get<Material[]>(this.apiUrl);
  }

  getMaterial(id: number): Observable<Material> {
    return this.http.get<Material>(`${this.apiUrl}/${id}`);
  }

  createMaterial(material: Omit<Material, 'id'>): Observable<Material> {
    return this.http.post<Material>(this.apiUrl, material);
  }

  updateMaterial(id: number, material: Partial<Material>): Observable<Material> {
    return this.http.put<Material>(`${this.apiUrl}/${id}`, material);
  }

  deleteMaterial(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}