import { INestApplication, ValidationPipe } from '@nestjs/common';

/** Configuración global compartida por main.ts y las pruebas e2e. */
export function configureApp(app: INestApplication): void {
  // Todas las rutas quedan bajo /api (ej: /api/productos, /api/health)
  app.setGlobalPrefix('api');

  // Valida los body con los decoradores de class-validator de los DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // elimina campos que no están en el DTO
      forbidNonWhitelisted: true, // y responde 400 si llegan
      transform: true,
    }),
  );
}
