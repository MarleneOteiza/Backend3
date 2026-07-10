import request from 'supertest';
import { jest } from '@jest/globals';

describe('Docs route', () => {
  beforeEach(() => {
    jest.resetModules();
    delete process.env.NODE_ENV;
    delete process.env.ENABLE_DOCS;
  });

  test('serves the docs UI when docs are explicitly enabled in production', async () => {
    process.env.NODE_ENV = 'production';
    process.env.ENABLE_DOCS = 'true';

    const { default: app } = await import('../src/app.js');
    const response = await request(app).get('/api/docs/');

    expect(response.status).toBe(200);
  });
});
