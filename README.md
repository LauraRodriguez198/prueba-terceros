# Prueba técnica – Gestión de Terceros

Aplicación web para crear y consultar terceros (personas naturales y jurídicas) con sus sedes.

**Autora:** Laura Daniela Rodríguez López
**Cargo:** Pasante – Desarrollador
**Correo:** rodriguezlaura0811@gmail.com

## Funcionalidades

- Crear terceros de tipo **persona natural** (nombre, apellido, tipo de identificación CC/CE/TI, identificación) o **persona jurídica** (razón social, NIT).
- Datos comunes: teléfono, correo, dirección y estado (Activo/Inactivo).
- Agregar una o varias **sedes** a cada tercero (nombre, dirección, teléfono, estado).
- Consultar terceros con **filtro por identificación o NIT**.
- Grilla con identificación/NIT, nombre/razón social, teléfono y estado.
- Opción **Editar** que solo cambia el estado (Activo ↔ Inactivo).
- Validaciones: campos obligatorios, identificación numérica, correo válido y no se permiten terceros repetidos.

## Tecnologías

- **Backend:** Node.js + Express
- **Base de datos:** MySQL (XAMPP)
- **Frontend:** HTML, CSS y JavaScript
- **Arquitectura:** API REST

## Modelo entidad relación

Un tercero puede tener una o varias sedes (relación 1 a muchos).

![Modelo ER](database/modelo-er.png)

## Cómo ejecutar el proyecto

1. Instalar [Node.js](https://nodejs.org) y [XAMPP](https://www.apachefriends.org).
2. En XAMPP iniciar **Apache** y **MySQL**.
3. En phpMyAdmin crear la base de datos `prueba_terceros` y ejecutar el archivo `database/script.sql`.
4. En la carpeta del proyecto ejecutar:
   ```
   npm install
   node server.js
   ```
5. Abrir en el navegador:
   - Crear terceros: http://localhost:3000/crear.html
   - Consultar terceros: http://localhost:3000/consulta.html

## Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| POST | /api/terceros | Crea un tercero |
| GET | /api/terceros?identificacion= | Consulta terceros (filtro opcional) |
| PATCH | /api/terceros/:id/estado | Cambia el estado Activo/Inactivo |
| POST | /api/terceros/:id/sedes | Crea una sede del tercero |
| GET | /api/terceros/:id/sedes | Lista las sedes del tercero |

## Capturas

![Crear persona natural](capturas/crear-natural.png)
![Crear persona jurídica](capturas/crear-juridica.png)
![Sedes](capturas/sedes.png)
![Consulta](capturas/consulta.png)
![Editar estado](capturas/editar-estado.png)