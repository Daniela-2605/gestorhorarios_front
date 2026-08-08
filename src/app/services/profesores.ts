import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environments';
import { Profesor } from '../interfaces/profesor';

@Injectable({
  providedIn: 'root',
})
export class ProfesoresService {

  private http = inject(HttpClient);

  private api = environment.apiUrl;

  listar(): Observable<Profesor[]> {

    return this.http.get<Profesor[]>(
      `${this.api}/profesores/`
    );

  }

  crear(profesor: Profesor): Observable<Profesor> {

    return this.http.post<Profesor>(
      `${this.api}/profesores/crear/`,
      profesor
    );

  }

  editar(id: number, profesor: Profesor): Observable<Profesor> {

    return this.http.put<Profesor>(
      `${this.api}/profesores/editar/${id}/`,
      profesor
    );

  }

  eliminar(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.api}/profesores/eliminar/${id}/`
    );

  }

}