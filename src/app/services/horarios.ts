import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environments';
import { Horario } from '../interfaces/horario';

@Injectable({
  providedIn: 'root',
})
export class HorariosService {

  private http = inject(HttpClient);

  private api = environment.apiUrl;

  listar(): Observable<Horario[]> {

    return this.http.get<Horario[]>(
      `${this.api}/horarios/`
    );

  }

  misHorarios(): Observable<Horario[]> {

    return this.http.get<Horario[]>(
      `${this.api}/profesor/mis-horarios/`
    );

  }

  crear(horario: Horario): Observable<Horario> {

    return this.http.post<Horario>(
      `${this.api}/horarios/crear/`,
      horario
    );

  }

  editar(id: number, horario: Horario): Observable<Horario> {

    return this.http.put<Horario>(
      `${this.api}/horarios/editar/${id}/`,
      horario
    );

  }

  eliminar(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.api}/horarios/eliminar/${id}/`
    );

  }

}