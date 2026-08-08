import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environments';
import { Bloque } from '../interfaces/bloque';

@Injectable({
  providedIn: 'root',
})
export class BloquesService {

  private http = inject(HttpClient);

  private api = environment.apiUrl;

  listar(): Observable<Bloque[]> {

    return this.http.get<Bloque[]>(
      `${this.api}/bloques/`
    );

  }

  crear(bloque: Bloque): Observable<Bloque> {

    return this.http.post<Bloque>(
      `${this.api}/bloques/crear/`,
      bloque
    );

  }

  editar(id: number, bloque: Bloque): Observable<Bloque> {

    return this.http.put<Bloque>(
      `${this.api}/bloques/editar/${id}/`,
      bloque
    );

  }

  eliminar(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.api}/bloques/eliminar/${id}/`
    );

  }

}