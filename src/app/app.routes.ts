import { Routes } from '@angular/router';

import { Login } from './pages/login/login';

import { AdminLayout } from './layouts/admin-layout/admin-layout';

import { Dashboard } from './pages/admin/dashboard/dashboard';
import { DashboardProfesor } from './pages/profesor/dashboard/dashboard';

import { Programas } from './pages/programas/programas';
import { Sedes } from './pages/sedes/sedes';
import { Bloques } from './pages/bloques/bloques';
import { Espacios } from './pages/espacios/espacios';
import { Materias } from './pages/materias/materias';
import { Profesores } from './pages/profesores/profesores';
import { Horarios } from './pages/horarios/horarios';
import { BuscarSalon } from './pages/buscar-salon/buscar-salon';
import { MisHorarios } from './pages/profesor/mis-horarios/mis-horarios';

import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';


export const routes: Routes = [

  {
    path: '',
    component: Login
  },


  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard, adminGuard],

    children: [

      {
        path: '',
        component: Dashboard
      },

      {
        path: 'programas',
        component: Programas
      },

      {
        path: 'sedes',
        component: Sedes
      },

      {
        path: 'bloques',
        component: Bloques
      },

      {
        path: 'espacios',
        component: Espacios
      },

      {
        path: 'materias',
        component: Materias
      },

      {
        path: 'profesores',
        component: Profesores
      },

      {
        path: 'horarios',
        component: Horarios
      },

      {
        path: 'buscar-salon',
        component: BuscarSalon
      }

    ]

  },

  {
    path: 'profesor/mis-horarios',
    component: MisHorarios,
    canActivate: [authGuard]
  },

  {
    path: 'profesor',
    component: DashboardProfesor,
    canActivate: [authGuard]
  },


  {
    path: 'buscar-salon',
    component: BuscarSalon,
    canActivate: [authGuard]
  },


  {
    path: '**',
    redirectTo: ''
  }

];