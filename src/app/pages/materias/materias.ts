import { ChangeDetectorRef,Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MateriasService } from '../../services/materias';
import { ProgramasService } from '../../services/programas';

import { Materia } from '../../interfaces/materia';
import { Programa } from '../../interfaces/programa';

@Component({
  selector: 'app-materias',
  imports: [CommonModule, FormsModule],
  templateUrl: './materias.html',
  styleUrl: './materias.css',
})
export class Materias implements OnInit {

  private materiasService = inject(MateriasService);
  private programasService = inject(ProgramasService);
  private cdr=inject(ChangeDetectorRef);

  materias: Materia[] = [];

  programas: Programa[] = [];

  materia: Materia = {
    nrc: 0,
    nombre: '',
    programa: 0
  };

  editando = false;

  idEditando: number | null = null;

  ngOnInit(): void {

    this.listarMaterias();
    this.listarProgramas();

  }

 listarMaterias(): void {

    this.materiasService.listar().subscribe({

      next: (respuesta) => {

        console.log('MATERIAS RECIBIDAS:', respuesta);

        this.materias = respuesta;
        this.cdr.detectChanges();

      },

      error: (error) => {

        console.log('ERROR AL CARGAR MATERIAS:', error);

        alert('Error al cargar las materias');

      }

    });

  }

  listarProgramas(): void {

    this.programasService.listar().subscribe({

      next: (respuesta) => {

        this.programas = respuesta;
        this.cdr.detectChanges();

      },

      error: () => {

        alert('Error al cargar los programas');

      }

    });

  }

  guardarMateria(): void {

    if (!this.materia.nrc || !this.materia.nombre || !this.materia.programa) {

      alert('Todos los campos son obligatorios');
      return;

    }

    if (this.editando && this.idEditando !== null) {

      this.materiasService.editar(this.idEditando, this.materia).subscribe({

        next: () => {

          this.listarMaterias();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al editar la materia');

        }

      });

    } else {

      this.materiasService.crear(this.materia).subscribe({

        next: () => {

          this.listarMaterias();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al crear la materia');

        }

      });

    }

  }

  cargarMateria(materiaSeleccionada: Materia): void {

    this.materia = {
      nrc: materiaSeleccionada.nrc,
      nombre: materiaSeleccionada.nombre,
      programa: materiaSeleccionada.programa
    };

    this.idEditando = materiaSeleccionada.id ?? null;
    this.editando = true;

  }

  eliminarMateria(id: number | undefined): void {

    if (!id) {

      return;

    }

    const confirmar = confirm('¿Seguro que deseas eliminar esta materia?');

    if (!confirmar) {

      return;

    }

    this.materiasService.eliminar(id).subscribe({

      next: () => {

        this.listarMaterias();

      },

      error: () => {

        alert('Error al eliminar la materia');

      }

    });

  }

  obtenerNombrePrograma(idPrograma: number): string {

    const programaEncontrado = this.programas.find(
      programa => programa.id === idPrograma
    );

    return programaEncontrado ? programaEncontrado.nombre : 'Sin programa';

  }

  limpiarFormulario(): void {

    this.materia = {
      nrc: 0,
      nombre: '',
      programa: 0
    };

    this.editando = false;
    this.idEditando = null;

  }

}