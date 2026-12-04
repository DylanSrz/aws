import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { buildDataSourceOptions } from './database/typeorm.config.js';
import { HealthModule } from './health/health.module.js';
import { ProductosModule } from './productos/productos.module.js';

@Module({
  imports: [
    // Lee el .env (en local). En Docker las variables vienen del compose.
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        ...buildDataSourceOptions(process.env),
        // Aplica las migraciones pendientes al arrancar la API
        migrationsRun: true,
      }),
    }),
    ProductosModule,
    HealthModule,
  ],
})
export class AppModule {}
