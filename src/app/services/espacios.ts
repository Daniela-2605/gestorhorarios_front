import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environments';
import { Espacio } from '../interfaces/espacio';

@Injectable({
  providedIn: 'root',
})
export class EspaciosService {

  private http = inject(HttpClient);

  private api = environment.apiUrl;

  listar(): Observable<Espacio[]> {

    return this.http.get<Espacio[]>(
      `${this.api}/espacios/`
    );

  }

  crear(espacio: Espacio): Observable<Espacio> {

    return this.http.post<Espacio>(
      `${this.api}/espacios/crear/`,
      espacio
    );

  }

  editar(id: number, espacio: Espacio): Observable<Espacio> {

    return this.http.put<Espacio>(
      `${this.api}/espacios/editar/${id}/`,
      espacio
    );

  }

  eliminar(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.api}/espacios/eliminar/${id}/`
    );

  }

}