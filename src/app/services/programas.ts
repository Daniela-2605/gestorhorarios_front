import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environments';
import { Programa } from '../interfaces/programa';

@Injectable({
  providedIn: 'root',
})
export class ProgramasService {

  private http = inject(HttpClient);

  private api = environment.apiUrl;

  listar(): Observable<Programa[]> {

    return this.http.get<Programa[]>(
      `${this.api}/programas/`
    );

  }

  crear(programa: Programa): Observable<Programa> {

    return this.http.post<Programa>(
      `${this.api}/programas/crear/`,
      programa
    );

  }

  editar(id: number, programa: Programa): Observable<Programa> {

    return this.http.put<Programa>(
      `${this.api}/programas/editar/${id}/`,
      programa
    );

  }

  eliminar(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.api}/programas/eliminar/${id}/`
    );

  }

}