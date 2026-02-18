import request from 'supertest';
import app from '../src/app.js';

test('401 without key', async () => {
  const r = await request(app).get('/private');
  expect(r.status).toBe(401);
  expect(r.body).toMatchObject({ error: 'unauthorized' });
});

test('200 with key', async () => {
  const r = await request(app).get('/private').set('x-api-key', 'secret');
  expect(r.status).toBe(200);
  expect(r.body.ok).toBe(true);
});
