import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /api/communities creates a community (201)', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Dagahaley Youth',
        description: 'A youth community',
        type: 'youth',
      })
      .expect(201);

    expect(response.body.id).toBeDefined();
    expect(response.body.name).toBe('Dagahaley Youth');
    expect(response.body.createdAt).toBeDefined();
  });

  it('GET /api/communities lists communities (200)', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/communities')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThanOrEqual(1);
  });

  it('GET /api/communities?search=dag filters by name (200)', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/communities?search=dag')
      .expect(200);

    expect(response.body.length).toBeGreaterThanOrEqual(1);
    expect(response.body.every((item: { name: string }) =>
      item.name.toLowerCase().includes('dag'),
    )).toBe(true);
  });

  it('GET /api/communities/:id returns 404 for an unknown ID', async () => {
    await request(app.getHttpServer())
      .get('/api/communities/not-a-real-id')
      .expect(404);
  });
});
