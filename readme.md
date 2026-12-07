# Parcial API REST

API REST desacoplada en Node.js con autenticación en MySQL y JWT de 60 segundos,
y CRUD de productos en SQLite.

## Tecnologías
Node.js, Express, MySQL (mysql2), SQLite (better-sqlite3), JWT, bcryptjs.

## Estructura
src/controllers, src/routes, src/models, src/middlewares, src/config

## Instalación
1. Crear la base `parcial_api` en MySQL (ver `database/schema.sql`).
2. `npm install`
3. Copiar `.env.example` a `.env` y completar credenciales.
4. `npm run seed`
5. `npm run dev`

## Endpoints
| Método | Ruta | Protegida | Descripción |
|---|---|---|---|
| POST | /api/auth/register | No | Registrar usuario |
| POST | /api/auth/login | No | Login, devuelve JWT (60s) |
| GET | /api/auth/me | Sí | Usuario del token |
| GET | /api/products | Sí | Listar productos |
| GET | /api/products/:id | Sí | Obtener producto |
| POST | /api/products | Sí | Crear producto |
| PUT | /api/products/:id | Sí | Actualizar producto |
| DELETE | /api/products/:id | Sí | Eliminar producto |

## Autenticación
Header `Authorization: Bearer <token>`. El token expira a los 60 s y responde 401.

## Autor
Miguel Suarez 
