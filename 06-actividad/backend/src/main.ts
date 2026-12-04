import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { configureApp } from './app.setup.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  configureApp(app);

  // Swagger en /api/docs
  const config = new DocumentBuilder()
    .setTitle('API de Productos')
    .setDescription('CRUD básico con NestJS, TypeORM y PostgreSQL')
    .setVersion('1.0')
    .build();
  SwaggerModule.setup('api/docs', app, () =>
    SwaggerModule.createDocument(app, config),
  );

  // Cierra la conexión a la base de datos al detener el contenedor
  app.enableShutdownHooks();

  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port, '0.0.0.0');
  console.log(`API escuchando en http://localhost:${port}/api`);
}
await bootstrap();
