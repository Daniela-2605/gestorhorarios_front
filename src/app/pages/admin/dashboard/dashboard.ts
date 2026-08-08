import { ChangeDetectorRef,Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProgramasService } from '../../../services/programas';
import { SedesService } from '../../../services/sedes';
import { BloquesService } from '../../../services/bloques';
import { EspaciosService } from '../../../services/espacios';
import { MateriasService } from '../../../services/materias';
import { ProfesoresService } from '../../../services/profesores';
import { HorariosService } from '../../../services/horarios';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  private programasService = inject(ProgramasService);
  private sedesService = inject(SedesService);
  private bloquesService = inject(BloquesService);
  private espaciosService = inject(EspaciosService);
  private materiasService = inject(MateriasService);
  private profesoresService = inject(ProfesoresService);
  private horariosService = inject(HorariosService);
  private cdr=inject(ChangeDetectorRef);

  totalProgramas = 0;
  totalSedes = 0;
  totalBloques = 0;
  totalEspacios = 0;
  totalMaterias = 0;
  totalProfesores = 0;
  totalHorarios = 0;

  ngOnInit(): void {

    this.cargarTotales();

  }

  cargarTotales(): void {

    this.programasService.listar().subscribe({
      next: (respuesta) => {
        console.log('TOTAL PROGRAMAS:', respuesta.length, respuesta);
        this.totalProgramas = respuesta.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.log('ERROR PROGRAMAS DASHBOARD:', error);
      }
    });

    this.sedesService.listar().subscribe({
      next: (respuesta) => {
        console.log('TOTAL SEDES:', respuesta.length, respuesta);
        this.totalSedes = respuesta.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.log('ERROR SEDES DASHBOARD:', error);
      }
    });

    this.bloquesService.listar().subscribe({
      next: (respuesta) => {
        console.log('TOTAL BLOQUES:', respuesta.length, respuesta);
        this.totalBloques = respuesta.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.log('ERROR BLOQUES DASHBOARD:', error);
      }
    });

    this.espaciosService.listar().subscribe({
      next: (respuesta) => {
        console.log('TOTAL ESPACIOS:', respuesta.length, respuesta);
        this.totalEspacios = respuesta.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.log('ERROR ESPACIOS DASHBOARD:', error);
      }
    });

    this.materiasService.listar().subscribe({
      next: (respuesta) => {
        console.log('TOTAL MATERIAS:', respuesta.length, respuesta);
        this.totalMaterias = respuesta.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.log('ERROR MATERIAS DASHBOARD:', error);
      }
    });

    this.profesoresService.listar().subscribe({
      next: (respuesta) => {
        console.log('TOTAL PROFESORES:', respuesta.length, respuesta);
        this.totalProfesores = respuesta.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.log('ERROR PROFESORES DASHBOARD:', error);
      }
    });

    this.horariosService.listar().subscribe({
      next: (respuesta) => {
        console.log('TOTAL HORARIOS:', respuesta.length, respuesta);
        this.totalHorarios = respuesta.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.log('ERROR HORARIOS DASHBOARD:', error);
      }
    });

  }

}