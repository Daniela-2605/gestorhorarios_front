import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router);

  const token = localStorage.getItem('token');

  let requestFinal = req;

  if (token) {

    requestFinal = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

  }

  return next(requestFinal).pipe(

    catchError((error) => {

      if (error.status === 401) {

        localStorage.removeItem('token');
        localStorage.removeItem('rol');

        alert('Tu sesión ha vencido. Inicia sesión nuevamente.');

        router.navigate(['']);

      }

      return throwError(() => error);

    })

  );

};