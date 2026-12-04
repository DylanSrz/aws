import { DataSource } from 'typeorm';
import { buildDataSourceOptions } from './typeorm.config.js';

// Carga el archivo .env si existe (Node 20.12+). Dentro de Docker las
// variables ya llegan desde docker-compose, así que no es obligatorio.
try {
  process.loadEnvFile();
} catch {
  // sin .env: se usan las variables del entorno
}

/**
 * DataSource que usa el CLI de TypeORM para generar y ejecutar migraciones.
 * Ver los scripts "migration:*" en package.json.
 */
export default new DataSource(buildDataSourceOptions());
