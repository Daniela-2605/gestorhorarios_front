import { ChangeDetectorRef,Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProfesoresService } from '../../services/profesores';
import { Profesor } from '../../interfaces/profesor';

@Component({
  selector: 'app-profesores',
  imports: [CommonModule, FormsModule],
  templateUrl: './profesores.html',
  styleUrl: './profesores.css',
})
export class Profesores implements OnInit {

  private profesoresService = inject(ProfesoresService);
  private cdr=inject(ChangeDetectorRef);

  profesores: Profesor[] = [];

  profesor: Profesor = {
    username: '',
    password: '',
    codigo: 0,
    nombre: '',
    apellido: '',
    correo: '',
    activo: true
  };

  editando = false;

  idEditando: number | null = null;

  ngOnInit(): void {

    this.listarProfesores();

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

  guardarProfesor(): void {

    if (
      !this.profesor.codigo ||
      !this.profesor.nombre ||
      !this.profesor.apellido ||
      !this.profesor.correo
    ) {

      alert('Código, nombre, apellido y correo son obligatorios');
      return;

    }

    if (!this.editando) {

      if (!this.profesor.username || !this.profesor.password) {

        alert('Usuario y contraseña son obligatorios para crear un profesor');
        return;

      }

      this.profesoresService.crear(this.profesor).subscribe({

        next: () => {

          this.listarProfesores();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al crear el profesor');

        }

      });

    } else {

      if (this.idEditando === null) {

        return;

      }

      const profesorEditar: Profesor = {
        usuario: this.profesor.usuario,
        codigo: this.profesor.codigo,
        nombre: this.profesor.nombre,
        apellido: this.profesor.apellido,
        correo: this.profesor.correo,
        activo: this.profesor.activo
      };

      this.profesoresService.editar(this.idEditando, profesorEditar).subscribe({

        next: () => {

          this.listarProfesores();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al editar el profesor');

        }

      });

    }

  }

  cargarProfesor(profesorSeleccionado: Profesor): void {

    this.profesor = {
      id: profesorSeleccionado.id,
      usuario: profesorSeleccionado.usuario,
      codigo: profesorSeleccionado.codigo,
      nombre: profesorSeleccionado.nombre,
      apellido: profesorSeleccionado.apellido,
      correo: profesorSeleccionado.correo,
      activo: profesorSeleccionado.activo
    };

    this.idEditando = profesorSeleccionado.id ?? null;
    this.editando = true;

  }

  eliminarProfesor(id: number | undefined): void {

    if (!id) {

      return;

    }

    const confirmar = confirm('¿Seguro que deseas eliminar este profesor?');

    if (!confirmar) {

      return;

    }

    this.profesoresService.eliminar(id).subscribe({

      next: () => {

        this.listarProfesores();

      },

      error: () => {

        alert('Error al eliminar el profesor');

      }

    });

  }

  limpiarFormulario(): void {

    this.profesor = {
      username: '',
      password: '',
      codigo: 0,
      nombre: '',
      apellido: '',
      correo: '',
      activo: true
    };

    this.editando = false;
    this.idEditando = null;

  }

}