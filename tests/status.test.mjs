import request from 'supertest';
import app from '../src/app.js';

test('GET /status returns status and timestamp', async () => {
  const r = await request(app).get('/status');
  expect(r.status).toBe(200);
  expect(r.body.status).toBe('ok');
  expect(typeof r.body.time).toBe('string');
});

test('snapshot of status payload', async () => {
  const r = await request(app).get('/status');
  const stable = { ...r.body, time: '<iso-timestamp>' };
  expect(stable).toMatchSnapshot();
});
