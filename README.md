# Proyecto Eventos
API REST para una plataforma de **eventos musicales** (recitales y festivales), organizada por capas.
## Tecnologías
- Node.js (18.11 o superior)
- Express
- Mongoose (definición de modelos)
- dotenv
- Módulos ESM
## Instalación
```bash
git clone <URL-del-repositorio>
cd proyecto-eventos
npm install
```
## Variables de entorno
Copiar `.env.example` como `.env` y completar los valores:
| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor |
| `NODE_ENV` | Entorno de ejecución |
| `MONGO_URL` | URL de MongoDB (todavía no se usa para conectar) |
| `JWT_SECRET` | Secreto para JWT (se usará en próximas entregas) |
## Cómo ejecutar
```bash
npm run dev    # desarrollo, con recarga automática
npm start      # ejecución normal
```
## Estructura de carpetas
```
src/
├── app.js          # configura Express
├── server.js       # levanta el servidor
├── config/         # variables de entorno
├── routes/         # definición de rutas
├── controllers/    # manejo de request y response
├── services/       # lógica de negocio
├── repositories/   # abstracción del acceso a datos
├── dao/            # acceso a datos
├── models/         # esquemas User y Event
├── middlewares/    # errores y rutas inexistentes
└── utils/          # utilidades
```
## Rutas disponibles
| Método | Ruta | Respuesta |
|---|---|---|
| GET | `/api/health` | `{ "status": "ok", "message": "Servidor activo" }` |
| GET | `/api/events` | `{ "status": "success", "payload": [] }` |
| GET | `/api/sessions` | `{ "status": "success", "payload": [] }` (estructura inicial, sin autenticación) |