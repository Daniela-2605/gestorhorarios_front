# Gestor de Horarios - Frontend

Frontend del Sistema de Gestión de Horarios para Profesores.

Este proyecto corresponde a la parte visual de una aplicación web desarrollada para administrar horarios académicos, profesores, materias, programas, sedes, bloques y espacios físicos. El frontend permite que el usuario interactúe con el sistema mediante pantallas, formularios, tablas, navegación y consumo de la API del backend.

El frontend fue desarrollado con Angular y se conecta con un backend desarrollado en Django REST Framework.

---

## 1. Tecnologías utilizadas

* Angular
* TypeScript
* HTML
* CSS
* Bootstrap
* Consumo de API REST
* JWT para autenticación
* Git y GitHub para control de versiones

---

## 2. Estructura general del proyecto

La estructura principal del frontend es la siguiente:

```text
gestor-horarios-frontend/
│
├── public/
│   └── assets/
│
├── src/
│   ├── app/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── interfaces/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── shared/
│   │   ├── app.config.ts
│   │   ├── app.html
│   │   └── app.routes.ts
│   │
│   ├── environments/
│   ├── styles.css
│   └── main.ts
│
├── angular.json
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 3. Descripción de carpetas importantes

### `public/assets/`

Contiene archivos estáticos del proyecto, como imágenes, íconos u otros recursos visuales.

### `src/app/`

Contiene la lógica principal del frontend Angular.

### `src/app/pages/`

Contiene las páginas principales del sistema.

Ejemplos de páginas:

* Login
* Panel de administrador
* Panel de profesor
* Gestión de programas
* Gestión de sedes
* Gestión de bloques
* Gestión de espacios
* Gestión de materias
* Gestión de profesores
* Gestión de horarios
* Búsqueda de salones disponibles

### `src/app/layouts/`

Contiene las estructuras generales de la aplicación.

Ejemplos:

* Layout del administrador
* Layout del profesor

Los layouts permiten reutilizar elementos como navbar, sidebar y zona de contenido.

### `src/app/shared/`

Contiene componentes reutilizables del sistema.

Ejemplos:

* Navbar
* Sidebar
* Elementos visuales compartidos

### `src/app/services/`

Contiene los servicios encargados de comunicarse con el backend.

Los servicios hacen peticiones HTTP a la API Django para consultar, crear, editar o eliminar datos.

### `src/app/interfaces/`

Contiene las interfaces de TypeScript.

Estas interfaces ayudan a definir la estructura de los datos que se reciben o se envían al backend.

### `src/app/guards/`

Contiene protecciones de rutas.

Sirven para evitar que usuarios no autenticados entren a pantallas protegidas.

### `src/app/interceptors/`

Contiene interceptores HTTP.

Sirven para agregar automáticamente el token JWT a las peticiones hacia el backend.

### `src/environments/`

Contiene archivos de configuración de entorno.

Normalmente aquí se define la URL base del backend.

Ejemplo:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://127.0.0.1:8000'
};
```

---

## 4. Funcionalidades principales

El frontend permite al usuario interactuar con los módulos principales del sistema:

* Inicio de sesión
* Panel de administrador
* Panel de profesor
* Gestión de programas
* Gestión de sedes
* Gestión de bloques
* Gestión de espacios físicos
* Gestión de materias
* Gestión de profesores
* Gestión de horarios
* Consulta de salones o espacios disponibles
* Navegación protegida según autenticación
* Consumo de API REST
* Manejo de token JWT

---

## 5. Tipos de usuario

El sistema maneja principalmente dos tipos de usuario:

### Administrador

El administrador tiene acceso a las funciones principales de gestión del sistema.

Puede administrar:

* Programas
* Sedes
* Bloques
* Espacios
* Materias
* Profesores
* Horarios
* Búsqueda de salones disponibles

### Profesor

El profesor tiene acceso limitado.

Puede consultar la información relacionada con sus horarios y las funciones habilitadas para su perfil.

---

## 6. Conexión con el backend

El frontend se conecta con el backend Django mediante peticiones HTTP.

En desarrollo local, normalmente el backend debe estar ejecutándose en:

```text
http://127.0.0.1:8000/
```

y el frontend en:

```text
http://localhost:4200/
```

La URL del backend debe estar configurada en los archivos de entorno del frontend, por ejemplo:

```text
src/environments/
```

Ejemplo:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://127.0.0.1:8000'
};
```

Cuando el backend se despliegue en un servidor, esta URL se debe cambiar por la URL pública del backend.

Ejemplo:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://url-del-backend-desplegado.com'
};
```

---

## 7. Autenticación

El frontend utiliza autenticación mediante JWT.

El flujo general es:

1. El usuario inicia sesión desde el formulario de login.
2. El frontend envía usuario y contraseña al backend.
3. El backend responde con un token `access` y un token `refresh`.
4. El frontend guarda el token.
5. El token se envía en las peticiones protegidas.
6. Si el usuario cierra sesión, se elimina el token guardado.

Ruta usada para obtener token:

```text
POST /api/token/
```

Ruta usada para refrescar token:

```text
POST /api/token/refresh/
```

El token se envía en el encabezado:

```text
Authorization: Bearer TOKEN_ACCESS
```

---

## 8. Instalación local del frontend

Estos pasos son para ejecutar el frontend en un computador local.

---

### Paso 1: clonar el repositorio

Abrir una terminal y ejecutar:

```bash
git clone URL_DEL_REPOSITORIO_FRONTEND
```

Entrar a la carpeta del proyecto:

```bash
cd gestor-horarios-frontend
```

Abrir el proyecto en VS Code:

```bash
code .
```

---

### Paso 2: instalar dependencias

Ejecutar:

```bash
npm install
```

Este comando instala las dependencias necesarias del proyecto.

---

### Paso 3: verificar la URL del backend

Antes de ejecutar el frontend, revisar la URL del backend en:

```text
src/environments/
```

Para desarrollo local debería apuntar a:

```text
http://127.0.0.1:8000
```

Ejemplo:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://127.0.0.1:8000'
};
```

Además, el backend debe estar ejecutándose.

---

### Paso 4: ejecutar el frontend

Ejecutar:

```bash
ng serve
```

Si el comando anterior no funciona, se puede usar:

```bash
npx ng serve
```

Si todo está correcto, el frontend quedará disponible en:

```text
http://localhost:4200/
```

---

## 9. Orden recomendado para ejecutar el sistema localmente

Para probar el sistema completo en local, se recomienda este orden:

### Primero: ejecutar el backend

En la carpeta del backend:

```bash
venv\Scripts\activate
python manage.py runserver
```

El backend debe quedar en:

```text
http://127.0.0.1:8000/
```

### Segundo: ejecutar el frontend

En la carpeta del frontend:

```bash
npm install
ng serve
```

El frontend debe quedar en:

```text
http://localhost:4200/
```

---

## 10. Comandos útiles de Angular

Ejecutar el proyecto:

```bash
ng serve
```

Ejecutar el proyecto abriendo automáticamente el navegador:

```bash
ng serve -o
```

Compilar el proyecto:

```bash
ng build
```

Compilar para producción:

```bash
ng build --configuration production
```

Generar componente:

```bash
ng generate component nombre-componente
```

o de forma corta:

```bash
ng g c nombre-componente
```

Generar servicio:

```bash
ng generate service nombre-servicio
```

o de forma corta:

```bash
ng g s nombre-servicio
```

---

## 11. Rutas principales del sistema

Las rutas pueden variar según la configuración actual del archivo:

```text
src/app/app.routes.ts
```

De forma general, el sistema maneja rutas para:

* Login
* Panel principal del administrador
* Panel principal del profesor
* Programas
* Sedes
* Bloques
* Espacios
* Materias
* Profesores
* Horarios
* Búsqueda de salones disponibles

Si se modifica la navegación, se debe revisar también:

```text
src/app/app.routes.ts
src/app/layouts/
src/app/shared/
```

---

## 12. Consumo de servicios

Los servicios ubicados en:

```text
src/app/services/
```

son los encargados de consumir la API del backend.

Ejemplo general de consumo:

```typescript
this.http.get(`${this.apiUrl}/horarios/`);
```

Para crear datos normalmente se usa:

```typescript
this.http.post(`${this.apiUrl}/horarios/crear/`, data);
```

Para editar datos:

```typescript
this.http.put(`${this.apiUrl}/horarios/editar/${id}/`, data);
```

Para eliminar datos:

```typescript
this.http.delete(`${this.apiUrl}/horarios/eliminar/${id}/`);
```

---

## 13. Interceptor de token

El proyecto puede utilizar un interceptor HTTP para enviar automáticamente el token JWT en las peticiones al backend.

La idea general es que las peticiones protegidas incluyan:

```text
Authorization: Bearer TOKEN_ACCESS
```

Esto evita tener que agregar el token manualmente en cada servicio.

Si alguna petición responde con error 401, se debe revisar:

* Si el usuario inició sesión.
* Si el token se está guardando correctamente.
* Si el interceptor está registrado.
* Si el token no está vencido.

---

## 14. Guards o protección de rutas

Los guards permiten proteger rutas del sistema.

Su función es evitar que un usuario entre a páginas internas sin haber iniciado sesión.

Si una ruta no carga o redirige al login, revisar:

```text
src/app/guards/
src/app/app.routes.ts
```

---

## 15. Posibles errores comunes

### Error: `npm` no se reconoce

Posible causa:

Node.js no está instalado o no está agregado al PATH.

Solución:

Instalar Node.js y volver a abrir la terminal.

---

### Error al ejecutar `ng serve`

Posible causa:

Angular CLI no está instalado globalmente.

Solución 1:

```bash
npm install -g @angular/cli
```

Solución 2:

```bash
npx ng serve
```

---

### Error al instalar dependencias

Solución recomendada:

```bash
npm install
```

Si persiste, se puede intentar:

```bash
npm install --legacy-peer-deps
```

---

### Error de conexión con el backend

Posibles causas:

* El backend no está ejecutándose.
* La URL del backend está mal configurada.
* El backend está usando otro puerto.
* Falta configuración de CORS en Django.

Verificar que el backend esté activo en:

```text
http://127.0.0.1:8000/
```

---

### Error 401 Unauthorized

Posibles causas:

* No se inició sesión.
* No se está enviando el token.
* El token venció.
* El interceptor no está funcionando correctamente.

Solución:

* Iniciar sesión nuevamente.
* Revisar el almacenamiento del token.
* Revisar el interceptor.
* Verificar que el backend acepte el token enviado.

---

### Error 403 Forbidden

Posibles causas:

* El usuario no tiene permisos para realizar esa acción.
* El usuario no pertenece al grupo correcto en el backend.

Solución:

* Verificar los permisos del usuario en Django Admin.
* Revisar si el usuario pertenece a `Administradores` o `Profesores`.

---

### Pantalla en blanco

Posibles causas:

* Error en rutas.
* Error en imports.
* Error en algún componente.
* Error en consola del navegador.

Solución:

Abrir las herramientas del navegador con:

```text
F12
```

y revisar la pestaña:

```text
Console
```

---

## 16. Archivos importantes para revisar

### Rutas principales

```text
src/app/app.routes.ts
```

### Configuración general de Angular

```text
src/app/app.config.ts
```

### Estilos globales

```text
src/styles.css
```

### Servicios

```text
src/app/services/
```

### Interfaces

```text
src/app/interfaces/
```

### Guards

```text
src/app/guards/
```

### Interceptors

```text
src/app/interceptors/
```

### Layouts

```text
src/app/layouts/
```

### Componentes compartidos

```text
src/app/shared/
```

---

## 17. Notas para despliegue

Actualmente el frontend está preparado principalmente para desarrollo local.

Antes de desplegar el frontend, se deben revisar estos puntos:

* Confirmar que el backend ya esté desplegado.
* Cambiar la URL del backend local por la URL pública del backend.
* Revisar el archivo de entorno correspondiente.
* Ejecutar una compilación de prueba.
* Verificar que no existan errores con `ng build`.
* Confirmar que las rutas funcionen correctamente en producción.
* Confirmar que el backend permita peticiones desde la URL del frontend mediante CORS.

Comando recomendado para revisar compilación:

```bash
ng build
```

Para producción:

```bash
ng build --configuration production
```

---

## 18. Recomendación para despliegue

Una forma sencilla de desplegar el frontend es usar un servicio para aplicaciones estáticas.

Opciones posibles:

* Render Static Site
* Netlify
* Vercel

En este proyecto se debe tener en cuenta que el frontend depende del backend. Por eso, primero se debe desplegar el backend y después configurar la URL pública del backend en el frontend.

Orden recomendado:

```text
1. Desplegar backend
2. Obtener URL pública del backend
3. Configurar esa URL en Angular
4. Ejecutar ng build
5. Desplegar frontend
6. Probar login y módulos principales
```

---

## 19. Comandos útiles de Git

Ver estado de cambios:

```bash
git status
```

Agregar cambios:

```bash
git add .
```

Crear commit:

```bash
git commit -m "Mensaje del cambio"
```

Subir cambios a GitHub:

```bash
git push
```

Descargar cambios del repositorio:

```bash
git pull
```

---

## 20. Estado actual

Este frontend contiene las pantallas, servicios, rutas, layouts y componentes necesarios para consumir el backend del Sistema de Gestión de Horarios para Profesores.

Módulos incluidos o preparados:

* Login
* Panel de administrador
* Panel de profesor
* Gestión de programas
* Gestión de sedes
* Gestión de bloques
* Gestión de espacios
* Gestión de materias
* Gestión de profesores
* Gestión de horarios
* Búsqueda de salones disponibles
* Guards
* Interceptors
* Servicios
* Interfaces
* Layouts
* Componentes compartidos

---

## 21. Autoras

Proyecto desarrollado como parte del Seminario de Profundización en Ingeniería de Aplicaciones Web Full Stack con Python y Angular.

Integrantes:

* Daniela Gomez L.
* Valentina Quinayas A.
