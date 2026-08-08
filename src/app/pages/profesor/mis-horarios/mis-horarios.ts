import { ChangeDetectorRef,Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { HorariosService } from '../../../services/horarios';
import { MateriasService } from '../../../services/materias';
import { EspaciosService } from '../../../services/espacios';

import { Horario } from '../../../interfaces/horario';
import { Materia } from '../../../interfaces/materia';
import { Espacio } from '../../../interfaces/espacio';

@Component({
  selector: 'app-mis-horarios',
  imports: [CommonModule, RouterLink],
  templateUrl: './mis-horarios.html',
  styleUrl: './mis-horarios.css',
})
export class MisHorarios implements OnInit {

  private horariosService = inject(HorariosService);
  private materiasService = inject(MateriasService);
  private espaciosService = inject(EspaciosService);
  private cdr=inject(ChangeDetectorRef);

  horarios: Horario[] = [];
  materias: Materia[] = [];
  espacios: Espacio[] = [];

  cargando = true;

  ngOnInit(): void {

    this.cargarDatos();

  }

  cargarDatos(): void {

    let terminadas = 0;

    const finalizar = () => {

      terminadas++;

      console.log('Peticiones terminadas:', terminadas);

      if (terminadas === 3) {
        this.cargando = false;
        this.cdr.detectChanges();
      }

    };

    this.horariosService.misHorarios().subscribe({
      next: (respuesta) => {
        console.log('MIS HORARIOS:', respuesta);
        this.horarios = respuesta;
        this.cdr.detectChanges();
        finalizar();
      },
      error: (error) => {
        console.log('ERROR MIS HORARIOS:', error);
        finalizar();
      }
    });

    this.materiasService.listar().subscribe({
      next: (respuesta) => {
        console.log('MATERIAS:', respuesta);
        this.materias = respuesta;
        this.cdr.detectChanges();
        finalizar();
      },
      error: (error) => {
        console.log('ERROR MATERIAS:', error);
        finalizar();
      }
    });

    this.espaciosService.listar().subscribe({
      next: (respuesta) => {
        console.log('ESPACIOS:', respuesta);
        this.espacios = respuesta;
        this.cdr.detectChanges();
        finalizar();
      },
      error: (error) => {
        console.log('ERROR ESPACIOS:', error);
        finalizar();
      }
    });

  }

  obtenerNombreMateria(idMateria: number): string {

    const materiaEncontrada = this.materias.find(
      materia => materia.id === idMateria
    );

    return materiaEncontrada ? materiaEncontrada.nombre : 'Sin materia';

  }

  obtenerNombreEspacio(idEspacio: number): string {

    const espacioEncontrado = this.espacios.find(
      espacio => espacio.id === idEspacio
    );

    return espacioEncontrado ? espacioEncontrado.nombre : 'Sin espacio';

  }

}