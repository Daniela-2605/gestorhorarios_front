import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environments';
import { Login } from '../interfaces/login';
import { LoginResponse } from '../interfaces/login-response';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private http = inject(HttpClient);

  private api = environment.apiUrl;

  login(datos: Login): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(
      `${this.api}/api/token/`,
      datos
    );

  }

  guardarToken(token: string): void {

    localStorage.setItem('token', token);

  }

  guardarRol(rol: string): void {

    localStorage.setItem('rol', rol);

  }

  obtenerToken(): string | null {

    return localStorage.getItem('token');

  }

  obtenerRol(): string | null {

    return localStorage.getItem('rol');

  }

  estaLogueado(): boolean {

    return !!localStorage.getItem('token');

  }

  cerrarSesion(): void {

    localStorage.removeItem('token');
    localStorage.removeItem('rol');

  }

}