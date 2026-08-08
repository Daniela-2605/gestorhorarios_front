import { ChangeDetectorRef,Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SedesService } from '../../services/sedes';
import { Sede } from '../../interfaces/sede';

@Component({
  selector: 'app-sedes',
  imports: [CommonModule, FormsModule],
  templateUrl: './sedes.html',
  styleUrl: './sedes.css',
})
export class Sedes implements OnInit {

  private sedesService = inject(SedesService);
  private cdr = inject(ChangeDetectorRef);

  sedes: Sede[] = [];

  sede: Sede = {
    nombre: ''
  };

  editando = false;

  idEditando: number | null = null;

  ngOnInit(): void {

    this.listarSedes();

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

  guardarSede(): void {

    if (!this.sede.nombre) {

      alert('El nombre es obligatorio');
      return;

    }

    if (this.editando && this.idEditando !== null) {

      this.sedesService.editar(this.idEditando, this.sede).subscribe({

        next: () => {

          this.listarSedes();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al editar la sede');

        }

      });

    } else {

      this.sedesService.crear(this.sede).subscribe({

        next: () => {

          this.listarSedes();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al crear la sede');

        }

      });

    }

  }

  cargarSede(sedeSeleccionada: Sede): void {

    this.sede = {
      nombre: sedeSeleccionada.nombre
    };

    this.idEditando = sedeSeleccionada.id ?? null;
    this.editando = true;

  }

  eliminarSede(id: number | undefined): void {

    if (!id) {

      return;

    }

    const confirmar = confirm('¿Seguro que deseas eliminar esta sede?');

    if (!confirmar) {

      return;

    }

    this.sedesService.eliminar(id).subscribe({

      next: () => {

        this.listarSedes();

      },

      error: () => {

        alert('Error al eliminar la sede');

      }

    });

  }

  limpiarFormulario(): void {

    this.sede = {
      nombre: ''
    };

    this.editando = false;
    this.idEditando = null;

  }

}