import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';
import { Producto } from '../productos/entities/producto.entity.js';

/**
 * Opciones de conexión a PostgreSQL, compartidas por la app (TypeOrmModule)
 * y por el CLI de TypeORM (data-source.ts), para que ambos usen la misma
 * configuración.
 */
export function buildDataSourceOptions(
  env: NodeJS.ProcessEnv = process.env,
): DataSourceOptions {
  return {
    type: 'postgres',
    host: env.DB_HOST ?? 'localhost',
    port: Number(env.DB_PORT ?? 5432),
    username: env.DB_USER ?? 'postgres',
    password: env.DB_PASSWORD ?? 'postgres',
    database: env.DB_NAME ?? 'productos_db',
    entities: [Producto],
    // Las migraciones compiladas viven en dist/database/migrations
    migrations: [join(import.meta.dirname, 'migrations', '*.js')],
    // Nunca sincronizar el esquema automáticamente: se usan migraciones
    synchronize: false,
    logging: env.DB_LOGGING === 'true',
  };
}
