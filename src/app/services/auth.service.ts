import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface User {
  username: string;
  role: 'admin' | 'user';
  isAuthenticated: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    // Verificar si hay credenciales guardadas en localStorage
    this.loadStoredUser();
  }

  /**
   * Intenta autenticar al usuario validando las credenciales contra el backend
   */
  login(username: string, password: string): Observable<boolean> {
    // Validar credenciales haciendo una petición al backend
    // Usamos el endpoint de solicitudes como prueba (cualquier endpoint protegido sirve)
    const headers = new HttpHeaders({
      'Authorization': 'Basic ' + btoa(`${username}:${password}`)
    });

    // Hacemos una petición simple para validar las credenciales
    // Puedes cambiar esto por un endpoint específico de login si lo tienes
    return this.http.get<any>(`${environment.apiUrl}/solicitudes/all`, { headers, observe: 'response' })
      .pipe(
        map(response => {
          if (response.status === 200) {
            // Credenciales válidas - guardar usuario
            const user: User = {
              username: username,
              role: this.determineRole(username), // Determinar rol (puedes mejorarlo con respuesta del backend)
              isAuthenticated: true
            };
            this.setCurrentUser(user, password);
            return true;
          }
          return false;
        }),
        catchError((error) => {
          console.error('Error en autenticación:', error);
          console.error('Status:', error.status);
          console.error('Message:', error.message);
          // Si el error es 401 o 403, las credenciales son incorrectas
          if (error.status === 401 || error.status === 403) {
            console.error('Credenciales incorrectas o usuario sin permisos');
            return of(false);
          }
          // Para otros errores, también retornamos false pero podrías manejarlos diferente
          console.error('Error de conexión o servidor');
          return of(false);
        })
      );
  }

  /**
   * Determina el rol del usuario (puedes mejorarlo consultando al backend)
   */
  private determineRole(username: string): 'admin' | 'user' {
    // Por ahora, asumimos que ciertos usuarios son admin
    // En producción, esto debería venir del backend
    const adminUsers = ['juan', 'admin', 'administrador', 'arquitecto'];
    return adminUsers.includes(username.toLowerCase()) ? 'admin' : 'user';
  }

  /**
   * Guarda el usuario actual y las credenciales
   */
  private setCurrentUser(user: User, password: string): void {
    this.currentUserSubject.next(user);
    // Guardar en localStorage (en producción, considera usar un servicio más seguro)
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('authCredentials', btoa(`${user.username}:${password}`));
  }

  /**
   * Carga el usuario guardado desde localStorage
   */
  private loadStoredUser(): void {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        this.currentUserSubject.next(user);
      } catch (e) {
        this.logout();
      }
    }
  }

  /**
   * Obtiene las credenciales guardadas
   */
  getCredentials(): string | null {
    return localStorage.getItem('authCredentials');
  }

  /**
   * Verifica si el usuario actual es administrador
   */
  isAdmin(): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === 'admin' && user?.isAuthenticated === true;
  }

  /**
   * Verifica si el usuario está autenticado
   */
  isAuthenticated(): boolean {
    const user = this.currentUserSubject.value;
    return user?.isAuthenticated === true;
  }

  /**
   * Cierra la sesión del usuario
   */
  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authCredentials');
  }

  /**
   * Obtiene el usuario actual
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
}

