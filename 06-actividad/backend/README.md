# API de Productos (NestJS + TypeORM + PostgreSQL)

Backend con un CRUD básico de productos y persistencia en PostgreSQL, listo para levantarse con `docker compose up` y desplegarse en EC2 (actividad [`../activity.md`](../activity.md)).

## Stack

| Pieza | Herramienta |
|---|---|
| Framework | NestJS 12 (TypeScript, ESM) |
| ORM | TypeORM 1.x con **migraciones** (sin `synchronize`) |
| Base de datos | PostgreSQL 16 |
| Validación | `class-validator` + `ValidationPipe` global |
| Documentación | Swagger en `/api/docs` |
| Pruebas | Vitest (unitarias y e2e) |
| Contenedores | Docker (imagen multi-etapa `node:24-alpine`) + Docker Compose |

## Endpoints

Puerto: **3000**. Todas las rutas empiezan por `/api`.

| Método | Ruta | Qué hace | Respuesta |
|---|---|---|---|
| GET | `/api/health` | Comprueba la API y la conexión a la base de datos | 200 |
| GET | `/api/productos` | Lista todos los productos | 200 |
| GET | `/api/productos/:id` | Un producto | 200 / 404 |
| POST | `/api/productos` | Crea un producto | 201 / 400 |
| PATCH | `/api/productos/:id` | Actualiza los campos enviados | 200 / 400 / 404 |
| DELETE | `/api/productos/:id` | Elimina un producto | 204 / 404 |
| GET | `/api/docs` | Swagger (probar todo desde el navegador) | 200 |

Body de ejemplo para `POST /api/productos`:

```json
{
  "nombre": "Teclado mecánico",
  "descripcion": "Switches rojos",
  "precio": 189900.5,
  "stock": 10
}
```

`nombre` y `precio` son obligatorios; `descripcion` y `stock` (por defecto `0`) son opcionales. Si mandas campos que no existen, un `nombre` vacío o un precio negativo, la API responde `400` con el detalle.

## Levantar con Docker

```bash
cp .env.example .env      # y cambia DB_PASSWORD
docker compose up -d --build
docker compose ps         # api y db deben decir (healthy)
curl http://localhost:3000/api/health
```

- Al arrancar, la API aplica sola las migraciones pendientes: la tabla `productos` se crea la primera vez.
- Los datos viven en el volumen `pgdata`: sobreviven a `docker compose down` y a reinicios. Solo se borran con `docker compose down -v`.
- La base de datos **no** publica su puerto: solo la API llega a ella por la red interna de Docker.
- Ambos servicios tienen `restart: unless-stopped`, así que vuelven a arrancar solos si la instancia se reinicia.

## Desplegar en EC2 (resumen de la actividad)

1. Este repositorio debe ser **público** en GitHub.
2. En el security group abre el puerto **3000** a `0.0.0.0/0` (SSH solo desde tu IP). Una `t3.micro` alcanza.
3. Dentro de la instancia, con Docker ya instalado (Parte 3 de la actividad):

   ```bash
   git clone https://github.com/DylanSrz/aws.git
   cd aws/06-actividad/backend
   cp .env.example .env
   nano .env                 # pon una contraseña propia en DB_PASSWORD
   docker compose up -d --build
   docker compose ps
   ```

4. Desde tu computador: `http://<ip-publica>:3000/api/health`, `http://<ip-publica>:3000/api/productos` y `http://<ip-publica>:3000/api/docs`.

Para publicar cambios: `git pull && docker compose up -d --build`.

## Desarrollo sin Docker (opcional)

Requiere Node.js 22.13+ (o 24) y **npm 11** (con npm 10 la instalación falla por un error de npm con las dependencias de Vitest). También necesitas un PostgreSQL accesible; lo más fácil es levantar solo la base de datos del compose, agregando temporalmente `ports: ["5432:5432"]` al servicio `db`.

```bash
npm install
npm run start:dev         # lee DB_HOST/DB_PORT/... del .env
```

## Migraciones

El esquema se versiona con migraciones en `src/database/migrations`. El CLI de TypeORM usa `src/database/data-source.ts` (compilado en `dist/`).

```bash
# Después de cambiar una entidad: compila y genera la migración con los cambios
npm run migration:generate -- src/database/migrations/NombreDelCambio

npm run build
npm run migration:show    # ver cuáles están aplicadas
npm run migration:run     # aplicarlas (la API también lo hace al arrancar)
npm run migration:revert  # deshacer la última
```

## Pruebas

```bash
npm test                  # unitarias (no necesitan base de datos)
npm run test:e2e          # punta a punta: necesitan PostgreSQL corriendo
```

## Estructura

```
src/
├── main.ts                    # arranque, Swagger, puerto
├── app.setup.ts               # prefijo /api y validación global
├── app.module.ts              # módulo raíz: config, TypeORM, módulos
├── database/
│   ├── typeorm.config.ts      # opciones de conexión (lee variables de entorno)
│   ├── data-source.ts         # DataSource para el CLI de migraciones
│   └── migrations/            # historial del esquema
├── health/                    # GET /api/health
└── productos/
    ├── entities/producto.entity.ts
    ├── dto/                   # CreateProductoDto, UpdateProductoDto
    ├── productos.controller.ts
    ├── productos.service.ts
    └── productos.module.ts
```
