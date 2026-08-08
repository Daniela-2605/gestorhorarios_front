import { ChangeDetectorRef,Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EspaciosService } from '../../services/espacios';
import { BloquesService } from '../../services/bloques';

import { Espacio } from '../../interfaces/espacio';
import { Bloque } from '../../interfaces/bloque';

@Component({
  selector: 'app-espacios',
  imports: [CommonModule, FormsModule],
  templateUrl: './espacios.html',
  styleUrl: './espacios.css',
})
export class Espacios implements OnInit {

  private espaciosService = inject(EspaciosService);
  private bloquesService = inject(BloquesService);
  private cdr=inject(ChangeDetectorRef);

  espacios: Espacio[] = [];

  bloques: Bloque[] = [];

  tipos = [
    { valor: 'salon', texto: 'Salón' },
    { valor: 'sala de sistemas', texto: 'Sala de sistemas' },
    { valor: 'laboratorio', texto: 'Laboratorio' },
    { valor: 'audiovisuales', texto: 'Audiovisuales' },
    { valor: 'auditorio', texto: 'Auditorio' }
  ];

  espacio: Espacio = {
    nombre: '',
    tipo: '',
    bloque: 0
  };

  editando = false;

  idEditando: number | null = null;

  ngOnInit(): void {

    this.listarEspacios();
    this.listarBloques();

  }

  listarEspacios(): void {

    this.espaciosService.listar().subscribe({

      next: (respuesta) => {

        console.log('ESPACIOS RECIBIDOS:', respuesta);

        this.espacios = respuesta;
        this.cdr.detectChanges();

      },

      error: (error) => {

        console.log('ERROR AL CARGAR ESPACIOS:', error);

        alert('Error al cargar los espacios');

      }

    });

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

  guardarEspacio(): void {

    if (!this.espacio.nombre || !this.espacio.tipo || !this.espacio.bloque) {

      alert('Todos los campos son obligatorios');
      return;

    }

    if (this.editando && this.idEditando !== null) {

      this.espaciosService.editar(this.idEditando, this.espacio).subscribe({

        next: () => {

          this.listarEspacios();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al editar el espacio');

        }

      });

    } else {

      this.espaciosService.crear(this.espacio).subscribe({

        next: () => {

          this.listarEspacios();
          this.limpiarFormulario();

        },

        error: () => {

          alert('Error al crear el espacio');

        }

      });

    }

  }

  cargarEspacio(espacioSeleccionado: Espacio): void {

    this.espacio = {
      nombre: espacioSeleccionado.nombre,
      tipo: espacioSeleccionado.tipo,
      bloque: espacioSeleccionado.bloque
    };

    this.idEditando = espacioSeleccionado.id ?? null;
    this.editando = true;

  }

  eliminarEspacio(id: number | undefined): void {

    if (!id) {

      return;

    }

    const confirmar = confirm('¿Seguro que deseas eliminar este espacio?');

    if (!confirmar) {

      return;

    }

    this.espaciosService.eliminar(id).subscribe({

      next: () => {

        this.listarEspacios();

      },

      error: () => {

        alert('Error al eliminar el espacio');

      }

    });

  }

  obtenerNombreBloque(idBloque: number): string {

    const bloqueEncontrado = this.bloques.find(
      bloque => bloque.id === idBloque
    );

    return bloqueEncontrado ? bloqueEncontrado.nombre : 'Sin bloque';

  }

  obtenerTextoTipo(valor: string): string {

    const tipoEncontrado = this.tipos.find(
      tipo => tipo.valor === valor
    );

    return tipoEncontrado ? tipoEncontrado.texto : valor;

  }

  limpiarFormulario(): void {

    this.espacio = {
      nombre: '',
      tipo: '',
      bloque: 0
    };

    this.editando = false;
    this.idEditando = null;

  }

}