const request = require('supertest');
const { app } = require('../server');

describe('server', () => {
  test('GET / responds with 200', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
  });
  test('live reload is disabled when the server is imported', async () => {
    const res = await request(app).get('/__live_reload');
    expect(res.status).toBe(204);
  });

  test('responses omit the framework header', async () => {
    const res = await request(app).get('/');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });
});
