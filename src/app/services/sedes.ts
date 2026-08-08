import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environments';
import { Sede } from '../interfaces/sede';

@Injectable({
  providedIn: 'root',
})
export class SedesService {

  private http = inject(HttpClient);

  private api = environment.apiUrl;

  listar(): Observable<Sede[]> {

    return this.http.get<Sede[]>(
      `${this.api}/sedes/`
    );

  }

  crear(sede: Sede): Observable<Sede> {

    return this.http.post<Sede>(
      `${this.api}/sedes/crear/`,
      sede
    );

  }

  editar(id: number, sede: Sede): Observable<Sede> {

    return this.http.put<Sede>(
      `${this.api}/sedes/editar/${id}/`,
      sede
    );

  }

  eliminar(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.api}/sedes/eliminar/${id}/`
    );

  }

}