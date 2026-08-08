import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environments';
import { Materia } from '../interfaces/materia';

@Injectable({
  providedIn: 'root',
})
export class MateriasService {

  private http = inject(HttpClient);

  private api = environment.apiUrl;

  listar(): Observable<Materia[]> {

    return this.http.get<Materia[]>(
      `${this.api}/materias/`
    );

  }

  crear(materia: Materia): Observable<Materia> {

    return this.http.post<Materia>(
      `${this.api}/materias/crear/`,
      materia
    );

  }

  editar(id: number, materia: Materia): Observable<Materia> {

    return this.http.put<Materia>(
      `${this.api}/materias/editar/${id}/`,
      materia
    );

  }

  eliminar(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.api}/materias/eliminar/${id}/`
    );

  }

}