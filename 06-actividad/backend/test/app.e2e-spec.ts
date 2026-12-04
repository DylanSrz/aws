import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { configureApp } from './../src/app.setup.js';

// Prueba de punta a punta: necesita PostgreSQL corriendo con las variables
// del .env (por ejemplo: docker compose up -d db).
describe('Productos (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/health', () => {
    return request(app.getHttpServer())
      .get('/api/health')
      .expect(200)
      .expect((res) => expect(res.body.database).toBe('up'));
  });

  it('CRUD completo de /api/productos', async () => {
    const server = app.getHttpServer();

    const creado = await request(server)
      .post('/api/productos')
      .send({ nombre: 'Producto e2e', precio: 1000.5, stock: 3 })
      .expect(201);
    const id = creado.body.id;
    expect(creado.body.precio).toBe(1000.5);

    await request(server).get(`/api/productos/${id}`).expect(200);

    const editado = await request(server)
      .patch(`/api/productos/${id}`)
      .send({ stock: 9 })
      .expect(200);
    expect(editado.body.stock).toBe(9);

    await request(server).delete(`/api/productos/${id}`).expect(204);
    await request(server).get(`/api/productos/${id}`).expect(404);
  });

  it('responde 400 si el body no es válido', () => {
    return request(app.getHttpServer())
      .post('/api/productos')
      .send({ nombre: '', precio: -1 })
      .expect(400);
  });
});
