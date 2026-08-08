import { ChangeDetectorRef,Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { BloquesService } from '../../services/bloques';
import { SedesService } from '../../services/sedes';

import { Bloque } from '../../interfaces/bloque';
import { Sede } from '../../interfaces/sede';

@Component({
  selector: 'app-bloques',
  imports: [CommonModule, FormsModule],
  templateUrl: './bloques.html',
  styleUrl: './bloques.css',
})
export class Bloques implements OnInit {

  private bloquesService = inject(BloquesService);
  private sedesService = inject(SedesService);
  private cdr=inject(ChangeDetectorRef);

  bloques: Bloque[] = [];

  sedes: Sede[] = [];

  bloque: Bloque = {
    nombre: '',
    sede: 0
  };

  editando = false;

  idEditando: number | null = null;

  ngOnInit(): void {

    this.listarBloques();
    this.listarSedes();

  }

  listarBloques(): void {

    this.bloquesService.listar().subscribe({

      next: (respuesta) => {

        this.bloques = respuesta;
        this.cdr.detectChanges();

      },

      error: () => {

        alert('Error al cargar los bloques');

      }

    });

  }

  listarSedes(): void {

    this.sedesService.listar().subscribe({

      next: (respuesta) => {

        this.sedes = respuesta;
        this.cdr.detectChanges();

      },

      error: () => {

        alert('Error al cargar las sedes');

      }

    });

  }

  guardarBloque(): void {

    if (!this.bloque.nombre || !this.bloque.sede) {

      alert('Todos los campos son obligatorios');
      return;

    }

    if (this.editando && this.idEditando !== null) {

      this.bloquesService.editar(this.idEditando, this.bloque).subscribe({

        next: () => {

          this.listarBloques();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al editar el bloque');

        }

      });

    } else {

      this.bloquesService.crear(this.bloque).subscribe({

        next: () => {

          this.listarBloques();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al crear el bloque');

        }

      });

    }

  }

  cargarBloque(bloqueSeleccionado: Bloque): void {

    this.bloque = {
      nombre: bloqueSeleccionado.nombre,
      sede: bloqueSeleccionado.sede
    };

    this.idEditando = bloqueSeleccionado.id ?? null;
    this.editando = true;

  }

  eliminarBloque(id: number | undefined): void {

    if (!id) {

      return;

    }

    const confirmar = confirm('¿Seguro que deseas eliminar este bloque?');

    if (!confirmar) {

      return;

    }

    this.bloquesService.eliminar(id).subscribe({

      next: () => {

        this.listarBloques();

      },

      error: () => {

        alert('Error al eliminar el bloque');

      }

    });

  }

  obtenerNombreSede(idSede: number): string {

    const sedeEncontrada = this.sedes.find(
      sede => sede.id === idSede
    );

    return sedeEncontrada ? sedeEncontrada.nombre : 'Sin sede';

  }

  limpiarFormulario(): void {

    this.bloque = {
      nombre: '',
      sede: 0
    };

    this.editando = false;
    this.idEditando = null;

  }

}