import { ChangeDetectorRef,Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HorariosService } from '../../services/horarios';
import { ProfesoresService } from '../../services/profesores';
import { MateriasService } from '../../services/materias';
import { EspaciosService } from '../../services/espacios';

import { Horario } from '../../interfaces/horario';
import { Profesor } from '../../interfaces/profesor';
import { Materia } from '../../interfaces/materia';
import { Espacio } from '../../interfaces/espacio';

@Component({
  selector: 'app-horarios',
  imports: [CommonModule, FormsModule],
  templateUrl: './horarios.html',
  styleUrl: './horarios.css',
})
export class Horarios implements OnInit {

  private horariosService = inject(HorariosService);
  private profesoresService = inject(ProfesoresService);
  private materiasService = inject(MateriasService);
  private espaciosService = inject(EspaciosService);
private cdr=inject(ChangeDetectorRef);

  horarios: Horario[] = [];

  profesores: Profesor[] = [];

  materias: Materia[] = [];

  espacios: Espacio[] = [];

  dias = [
    'lunes',
    'martes',
    'miercoles',
    'jueves',
    'viernes',
    'sabado'
  ];

  horario: Horario = {
    profesor: 0,
    materia: 0,
    espacio: 0,
    dia: '',
    hora_inicio: '',
    hora_fin: '',
    activo: true
  };

  editando = false;

  idEditando: number | null = null;

  ngOnInit(): void {

    this.listarHorarios();
    this.listarProfesores();
    this.listarMaterias();
    this.listarEspacios();

  }

  listarHorarios(): void {

    this.horariosService.listar().subscribe({

      next: (respuesta) => {

        this.horarios = respuesta;
        this.cdr.detectChanges();

      },

      error: () => {

        alert('Error al cargar los horarios');

      }

    });

  }

  listarProfesores(): void {

    this.profesoresService.listar().subscribe({

      next: (respuesta) => {

        this.profesores = respuesta;
        this.cdr.detectChanges();

      },

      error: () => {

        alert('Error al cargar los profesores');

      }

    });

  }

  listarMaterias(): void {

    this.materiasService.listar().subscribe({

      next: (respuesta) => {

        this.materias = respuesta;
        this.cdr.detectChanges();

      },

      error: () => {

        alert('Error al cargar las materias');

      }

    });

  }

  listarEspacios(): void {

    this.espaciosService.listar().subscribe({

      next: (respuesta) => {

        this.espacios = respuesta;
        this.cdr.detectChanges();

      },

      error: () => {

        alert('Error al cargar los espacios');

      }

    });

  }

  guardarHorario(): void {

    if (
      !this.horario.profesor ||
      !this.horario.materia ||
      !this.horario.espacio ||
      !this.horario.dia ||
      !this.horario.hora_inicio ||
      !this.horario.hora_fin
    ) {

      alert('Todos los campos son obligatorios');
      return;

    }

    if (this.editando && this.idEditando !== null) {

      this.horariosService.editar(this.idEditando, this.horario).subscribe({

        next: () => {

          this.listarHorarios();
          this.limpiarFormulario();

        },

        error: (error) => {

          console.log(error);
          alert('Error al editar el horario. Revisa si hay cruce de horario.');

        }

      });

    } else {

      this.horariosService.crear(this.horario).subscribe({

        next: () => {

          this.listarHorarios();
          this.limpiarFormulario();

        },

        error: (error) => {

          console.log(error);
          alert('Error al crear el horario. Revisa si hay cruce de profesor o espacio.');

        }

      });

    }

  }

  cargarHorario(horarioSeleccionado: Horario): void {

    this.horario = {
      profesor: horarioSeleccionado.profesor,
      materia: horarioSeleccionado.materia,
      espacio: horarioSeleccionado.espacio,
      dia: horarioSeleccionado.dia,
      hora_inicio: horarioSeleccionado.hora_inicio,
      hora_fin: horarioSeleccionado.hora_fin,
      activo: horarioSeleccionado.activo
    };

    this.idEditando = horarioSeleccionado.id ?? null;
    this.editando = true;

  }

  eliminarHorario(id: number | undefined): void {

    if (!id) {

      return;

    }

    const confirmar = confirm('¿Seguro que deseas eliminar este horario?');

    if (!confirmar) {

      return;

    }

    this.horariosService.eliminar(id).subscribe({

      next: () => {

        this.listarHorarios();

      },

      error: () => {

        alert('Error al eliminar el horario');

      }

    });

  }

  obtenerNombreProfesor(idProfesor: number): string {

    const profesorEncontrado = this.profesores.find(
      profesor => profesor.id === idProfesor
    );

    return profesorEncontrado
      ? `${profesorEncontrado.nombre} ${profesorEncontrado.apellido}`
      : 'Sin profesor';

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

  limpiarFormulario(): void {

    this.horario = {
      profesor: 0,
      materia: 0,
      espacio: 0,
      dia: '',
      hora_inicio: '',
      hora_fin: '',
      activo: true
    };

    this.editando = false;
    this.idEditando = null;

  }

}