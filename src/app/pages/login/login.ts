import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private auth = inject(Auth);
  private router = inject(Router);

  username = '';
  password = '';

  iniciarSesion(): void {

    this.auth.login({
      username: this.username,
      password: this.password
    }).subscribe({

      next: (respuesta) => {

        this.auth.guardarToken(respuesta.access);
        this.auth.guardarRol(respuesta.rol);

        if (respuesta.rol === 'Administrador') {

          this.router.navigate(['/admin']);

        } else {

          this.router.navigate(['/profesor']);

        }

      },

      error: () => {

        alert('Usuario o contraseña incorrectos');

      }

    });

  }

}