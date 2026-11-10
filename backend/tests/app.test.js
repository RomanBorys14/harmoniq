const request = require('supertest');
const express = require('express');
const createApp = require('../src/app');
const errorHandler = require('../src/middlewares/errorHandler');

describe('app', () => {
  const app = createApp();

  test('GET /api/health returns 200 { status: "ok" }', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /api/categories returns the fixed feed categories', async () => {
    const res = await request(app).get('/api/categories');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([
      { id: 'popular', name: 'Popular' },
      { id: 'general', name: 'All' },
    ]);
  });

  test('unknown route returns 404 { message: "Not found" }', async () => {
    const res = await request(app).get('/api/nope');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'Not found' });
  });

  test('GET /api-docs serves Swagger UI with the spec from openapi.yaml', async () => {
    const page = await request(app).get('/api-docs/');
    expect(page.status).toBe(200);
    expect(page.text).toContain('swagger-ui');

    const spec = await request(app).get('/api-docs/openapi.yaml');
    expect(spec.status).toBe(200);
    expect(spec.text).toContain('title: Harmoniq API');
  });

  test('malformed JSON body returns 400 with a message', async () => {
    const res = await request(app)
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send('{"bad"');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: expect.any(String) });
  });
});

describe('errorHandler', () => {
  test('unexpected error returns 500 without leaking its message', async () => {
    const app = express()
      .get('/boom', () => {
        throw new Error('db password is hunter2');
      })
      .use(errorHandler);
    jest.spyOn(console, 'error').mockImplementation(() => {});

    const res = await request(app).get('/boom');
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal server error' });
  });

  test('error with a non-error status is treated as 500', async () => {
    const app = express()
      .get('/boom', () => {
        throw Object.assign(new Error('weird'), { status: 200 });
      })
      .use(errorHandler);
    jest.spyOn(console, 'error').mockImplementation(() => {});

    const res = await request(app).get('/boom');
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal server error' });
  });
});
