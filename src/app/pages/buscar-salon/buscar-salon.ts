import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

import { SedesService } from '../../services/sedes';
import { BloquesService } from '../../services/bloques';
import { EspaciosService } from '../../services/espacios';
import { HorariosService } from '../../services/horarios';

import { Sede } from '../../interfaces/sede';
import { Bloque } from '../../interfaces/bloque';
import { Espacio } from '../../interfaces/espacio';
import { Horario } from '../../interfaces/horario';

@Component({
  selector: 'app-buscar-salon',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './buscar-salon.html',
  styleUrl: './buscar-salon.css',
})
export class BuscarSalon implements OnInit {

  private sedesService = inject(SedesService);
  private bloquesService = inject(BloquesService);
  private espaciosService = inject(EspaciosService);
  private horariosService = inject(HorariosService);
  private location = inject(Location);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  sedes: Sede[] = [];
  bloques: Bloque[] = [];
  espacios: Espacio[] = [];
  horarios: Horario[] = [];

  resultados: Espacio[] = [];

  sedeSeleccionada = 0;
  bloqueSeleccionado = 0;
  tipoSeleccionado = '';
  diaSeleccionado = '';
  horaInicio = '';
  horaFin = '';

  busquedaRealizada = false;
  cargando = true;

  tipos = [
    { valor: '', texto: 'Todos' },
    { valor: 'salon', texto: 'Salón' },
    { valor: 'sala de sistemas', texto: 'Sala de sistemas' },
    { valor: 'laboratorio', texto: 'Laboratorio' },
    { valor: 'audiovisuales', texto: 'Audiovisuales' },
    { valor: 'auditorio', texto: 'Auditorio' }
  ];

  dias = [
    'lunes',
    'martes',
    'miercoles',
    'jueves',
    'viernes',
    'sabado'
  ];

  ngOnInit(): void {

    this.cargarDatos();

  }

  cargarDatos(): void {

    let peticionesTerminadas = 0;

    const finalizarCarga = () => {

      peticionesTerminadas++;

      if (peticionesTerminadas === 4) {
        this.cargando = false;
        this.cdr.detectChanges();
      }

    };

    this.sedesService.listar().subscribe({
      next: (respuesta) => {
        this.sedes = respuesta;
        this.cdr.detectChanges();
        finalizarCarga();
      },
      error: () => {
        alert('Error al cargar las sedes');
        finalizarCarga();
      }
    });

    this.bloquesService.listar().subscribe({
      next: (respuesta) => {
        this.bloques = respuesta;
        this.cdr.detectChanges();
        finalizarCarga();
      },
      error: () => {
        alert('Error al cargar los bloques');
        finalizarCarga();
      }
    });

    this.espaciosService.listar().subscribe({
      next: (respuesta) => {
        this.espacios = respuesta;
        this.cdr.detectChanges();
        finalizarCarga();
      },
      error: () => {
        alert('Error al cargar los espacios');
        finalizarCarga();
      }
    });

    this.horariosService.listar().subscribe({
      next: (respuesta) => {
        this.horarios = respuesta;
        this.cdr.detectChanges();
        finalizarCarga();
      },
      error: () => {
        alert('Error al cargar los horarios');
        finalizarCarga();
      }
    });

  }

  buscar(): void {

    if (!this.diaSeleccionado || !this.horaInicio || !this.horaFin) {

      alert('Día, hora inicio y hora fin son obligatorios');
      return;

    }

    if (this.horaInicio >= this.horaFin) {

      alert('La hora de inicio debe ser menor que la hora fin');
      return;

    }

    let espaciosFiltrados = [...this.espacios];

    if (this.tipoSeleccionado) {

      espaciosFiltrados = espaciosFiltrados.filter(
        espacio => espacio.tipo === this.tipoSeleccionado
      );

    }

    if (this.bloqueSeleccionado) {

      espaciosFiltrados = espaciosFiltrados.filter(
        espacio => espacio.bloque === this.bloqueSeleccionado
      );

    }

    if (this.sedeSeleccionada) {

      const bloquesDeSede = this.bloques
        .filter(bloque => bloque.sede === this.sedeSeleccionada)
        .map(bloque => bloque.id);

      espaciosFiltrados = espaciosFiltrados.filter(
        espacio => bloquesDeSede.includes(espacio.bloque)
      );

    }

    this.resultados = espaciosFiltrados.filter(
      espacio => this.estaDisponible(espacio.id)
    );

    this.busquedaRealizada = true;

  }

  estaDisponible(idEspacio: number | undefined): boolean {

    if (!idEspacio) {
      return false;
    }

    const horariosDelEspacio = this.horarios.filter(
      horario =>
        horario.espacio === idEspacio &&
        horario.dia === this.diaSeleccionado &&
        horario.activo
    );

    for (const horario of horariosDelEspacio) {

      const hayCruce =
        this.horaInicio < horario.hora_fin &&
        this.horaFin > horario.hora_inicio;

      if (hayCruce) {
        return false;
      }

    }

    return true;

  }

  obtenerNombreBloque(idBloque: number): string {

    const bloqueEncontrado = this.bloques.find(
      bloque => bloque.id === idBloque
    );

    return bloqueEncontrado ? bloqueEncontrado.nombre : 'Sin bloque';

  }

  obtenerNombreSede(idBloque: number): string {

    const bloqueEncontrado = this.bloques.find(
      bloque => bloque.id === idBloque
    );

    if (!bloqueEncontrado) {
      return 'Sin sede';
    }

    const sedeEncontrada = this.sedes.find(
      sede => sede.id === bloqueEncontrado.sede
    );

    return sedeEncontrada ? sedeEncontrada.nombre : 'Sin sede';

  }

  obtenerTextoTipo(valor: string): string {

    const tipoEncontrado = this.tipos.find(
      tipo => tipo.valor === valor
    );

    return tipoEncontrado ? tipoEncontrado.texto : valor;

  }

  limpiar(): void {

    this.sedeSeleccionada = 0;
    this.bloqueSeleccionado = 0;
    this.tipoSeleccionado = '';
    this.diaSeleccionado = '';
    this.horaInicio = '';
    this.horaFin = '';
    this.resultados = [];
    this.busquedaRealizada = false;

  }

  esVistaAdmin(): boolean {
    return this.router.url.startsWith('/admin');
  }

  volver(): void {
    if (this.esVistaAdmin()) {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/profesor']);
    }
  }

}