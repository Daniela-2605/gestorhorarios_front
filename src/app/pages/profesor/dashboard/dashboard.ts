import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { Auth } from '../../../services/auth';

@Component({
  selector: 'app-dashboard-profesor',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardProfesor {

  private auth = inject(Auth);
  private router = inject(Router);

  cerrarSesion(): void {

    this.auth.cerrarSesion();
    this.router.navigate(['']);

  }

}