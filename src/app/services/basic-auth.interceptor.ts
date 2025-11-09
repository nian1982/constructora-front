import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class BasicAuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const username = 'juan';
    const password = 'password';
    const authHeader = 'Basic ' + btoa(`${username}:${password}`);

    // Solo agrega el header si la URL apunta a tu backend (localhost:8080)
    if (req.url.startsWith('http://localhost:8080')) {
      const authReq = req.clone({
        setHeaders: { Authorization: authHeader }
      });
      return next.handle(authReq);
    }
    return next.handle(req);
  }
}
