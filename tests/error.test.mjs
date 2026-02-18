import request from 'supertest';
import app from '../src/app.js';

test('500 async error gets handled centrally', async () => {
  const r = await request(app).get('/boom');
  expect(r.status).toBe(500);
  expect(r.body.error).toBe('fail');
});
