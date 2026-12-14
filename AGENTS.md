# AGENTS.md

Guía compacta para agentes que trabajen en este repositorio. Prioriza fuentes ejecutables (`package.json`, código, configuración) por sobre el README.

## Estructura del proyecto

- Aplicación MERN de historias clínicas; **no hay workspace/package.json raíz**. Instalar y ejecutar comandos dentro de `client/` o `server/`.
- `server/`: API Express en ESM (`"type": "module"`). Entrada real: `server/index.js`.
  - `routes/*.js`: define rutas y middlewares.
  - `controllers/*.js`: lógica de negocio/DB.
  - `models/pacienteDatos.js`: modelo Mongoose principal (`PacienteDatos`), con `atenciones[]` embebidas.
  - `middleware/auth.js`: JWT Bearer; asigna `req.userId`.
  - `middleware/upload.js` + `routes/uploads.js` + `controllers/upload.js`: carga de archivos de atenciones.
  - `uploads/`: archivos subidos en disco; está gitignorado.
- `client/`: Create React App (React 17, `react-scripts` 5), React Router v6, Redux + redux-thunk, MUI v5.
  - `src/api/index.js`: cliente Axios y llamadas HTTP.
  - `src/actions/`, `src/reducers/`, `src/constants/actionTypes.js`: flujo Redux.
  - `src/components/`: UI por dominio (Pacientes, Atenciones, Calendario, PDFs, Auth, etc.).

## Comandos verificados

Ejecutar desde el paquete correspondiente:

| Directorio | Instalar | Desarrollo | Build / Inicio | Tests |
| --- | --- | --- | --- | --- |
| `server/` | `npm install` | `npm run dev` | `npm start` (`node index.js`) | `npm test` (Node built-in test runner, `node --test`) |
| `client/` | `npm install` | `npm start` | `npm run build` | `npm test` (Jest/CRA en modo watch) |

- **Gotcha servidor**: `server/package.json` define `"dev": "nodemon app.js"`, pero el archivo de entrada existente es `server/index.js` y no hay `server/app.js`. Para desarrollo, verificar antes de usar `npm run dev`; la entrada confiable es `node index.js` / `npm start`.
- **Gotcha cliente**: `client/package.json` tiene `proxy` a `http://localhost:5001/`, pero `client/src/api/index.js` crea Axios con `baseURL: "http://localhost:5001"` hardcodeada. Cambios de host/puerto de API requieren revisar esta configuración.
- No hay scripts/config de lint, format, typecheck ni CI en el repo.

## Entorno y prerrequisitos

- MongoDB es requerido; el servidor conecta al iniciar.
- Variables usadas por el servidor:
  - `PORT`: puerto HTTP, por defecto `5001`.
  - `CONNECTION_URL`: MongoDB URI, por defecto `mongodb://localhost:27017/turnos_app`.
  - `SECRET`: secreto JWT usado por `middleware/auth.js`.
- `dotenv` se carga en `server/index.js` y también en `server/middleware/auth.js`. `.env` y `./server/.env` están gitignorados; no commitear secretos.
- `server/Procfile`: `web: npm run start`.

## Convenciones de API y datos

- Dominio principal: paciente (`PacienteDatos`). Incluye datos personales, domicilio, antecedentes, `resumen`, `proximaAtencion`, `tags` y `atenciones[]`.
- Las atenciones se guardan dentro del paciente; operaciones comunes: `POST /pacientes/:id/AddAtencion`, `PATCH /pacientes/:id/UpdateAtencion`, `PATCH /pacientes/:id/DeleteAtencion`.
- Existen endpoints específicos por sección de paciente (`personaPaciente`, `domicilioPaciente`, `afamiliaresPaciente`, `amedicosPaciente`, `aginecoPaciente`, `ahabitosPaciente`, `apsicosocialPaciente`, `resumenPaciente`, `proximaAtencionPaciente`). Antes de agregar un PATCH genérico, revisar si la UI ya usa estos endpoints.
- Auth: el cliente envía `Authorization: Bearer <token>` desde `localStorage.profile`; el servidor espera `req.userId`.
  - Token corto/custom: `jwt.verify(token, SECRET)` y usa `decoded.id`.
  - Token largo (p. ej. Google): `jwt.decode(token)` y usa `decoded.sub`.
- La mayoría de rutas de `/pacientes` usan `auth`. Excepción visible en código: `PATCH /pacientes/:id/DeleteFileAtencion` está registrada sin `auth` en `server/routes/pacientes.js`; confirmar intención antes de cambiar comportamiento de seguridad.
- Las respuestas no son totalmente uniformes: algunos endpoints devuelven `{ data, message, error }`/paginación, otros devuelven el documento actualizado o arrays. Al tocar backend, actualizar cliente Redux/API en el mismo cambio.

## Archivos y uploads

- Los archivos de atención se guardan en `server/uploads/<pacienteId>/<atencionId>/`.
- Al eliminar una atención, el controlador intenta borrar su carpeta en disco (`fs.rm(..., { recursive: true })`).
- Al eliminar archivo de atención, se elimina del disco y se quita de `atenciones[].selectedFiles`.
- `uploads/`, `build/`, `node_modules/` y `.env` están ignorados por git; no asumir que archivos subidos existen en otros entornos.

## Guía de cambios

- Mantener nombres de dominio existentes en español (`pacientes`, `atenciones`, `calendario`, `diagnosticos`, `practicas`) salvo necesidad explícita.
- Cambios de endpoint suelen requerir tocar en conjunto: `server/routes` + `server/controllers` (+ modelo si aplica) y `client/src/api` + `actions` + `reducers` + componente.
- **Se debe testear cada cambio.** En `server/`, agregar/actualizar tests (`server/tests/*.test.js`, runner nativo de Node) y ejecutar `npm test` desde `server/`. En `client/`, ejecutar `npm run build` (y tests si aplica). Para cambios sensibles, validar también con arranque del servidor y flujo manual afectado.
- `client/src/App.js` despacha `getAnoAtenciones()` al renderizar; tener en cuenta efectos secundarios globales al modificar carga inicial/autenticación.

# Instrucciones generales del proyecto

- No inspeccionar node_modules.
- No inspeccionar carpetas build, dist, uploads o coverage.
- No recorrer todo el proyecto innecesariamente.
- Buscar primero los archivos relacionados con el problema.
- No mostrar código completo cuando basten fragmentos.
- No repetir información ya explicada.
- No ejecutar búsquedas globales sin necesidad.
- Antes de modificar código, comprender su funcionamiento.
- Mantener compatibilidad con la arquitectura existente.
- Al terminar, informar archivos modificados y pruebas realizadas.
- Si la tarea es extensa, generar un resumen para continuar en otra sesión.