import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProgramasService } from '../../services/programas';
import { Programa } from '../../interfaces/programa';

@Component({
  selector: 'app-programas',
  imports: [CommonModule, FormsModule],
  templateUrl: './programas.html',
  styleUrl: './programas.css',
})
export class Programas implements OnInit {

  private programasService = inject(ProgramasService);
  private cdr = inject(ChangeDetectorRef);

  programas: Programa[] = [];

  programa: Programa = {
    codigo: 0,
    nombre: ''
  };

  editando = false;
  idEditando: number | null = null;

  ngOnInit(): void {
    this.listarProgramas();
  }

  listarProgramas(): void {

    this.programasService.listar().subscribe({

      next: (respuesta) => {

        console.log('PROGRAMAS RECIBIDOS:', respuesta);

        this.programas = respuesta;

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.log('ERROR PROGRAMAS:', error);

        alert('Error al cargar los programas');

      }

    });

  }

  guardarPrograma(): void {

    if (!this.programa.codigo || !this.programa.nombre) {
      alert('Todos los campos son obligatorios');
      return;
    }

    if (this.editando && this.idEditando !== null) {

      this.programasService.editar(this.idEditando, this.programa).subscribe({

        next: () => {
          this.listarProgramas();
          this.limpiarFormulario();
        },

        error: (error) => {
          console.log('ERROR EDITAR PROGRAMA:', error);
          alert('Error al editar el programa');
        }

      });

    } else {

      this.programasService.crear(this.programa).subscribe({

        next: () => {
          this.listarProgramas();
          this.limpiarFormulario();
        },

        error: (error) => {
          console.log('ERROR CREAR PROGRAMA:', error);
          alert('Error al crear el programa');
        }

      });

    }

  }

  cargarPrograma(programaSeleccionado: Programa): void {

    this.programa = {
      codigo: programaSeleccionado.codigo,
      nombre: programaSeleccionado.nombre
    };

    this.idEditando = programaSeleccionado.id ?? null;
    this.editando = true;

  }

  eliminarPrograma(id: number | undefined): void {

    if (!id) {
      return;
    }

    const confirmar = confirm('¿Seguro que deseas eliminar este programa?');

    if (!confirmar) {
      return;
    }

    this.programasService.eliminar(id).subscribe({

      next: () => {
        this.listarProgramas();
      },

      error: (error) => {
        console.log('ERROR ELIMINAR PROGRAMA:', error);
        alert('Error al eliminar el programa');
      }

    });

  }

  limpiarFormulario(): void {

    this.programa = {
      codigo: 0,
      nombre: ''
    };

    this.editando = false;
    this.idEditando = null;

  }

}