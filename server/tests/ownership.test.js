import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { createApp } from '../src/app.js';
import { pool } from '../src/db/pool.js';

process.env.JWT_SECRET = 'test-secret-for-ownership';

test('GET /api/readings requires authentication', async () => {
  const app = createApp();
  const res = await request(app).get('/api/readings');
  assert.equal(res.status, 401);
});

test('PUT /api/readings/:id returns 404 when reading belongs to another user', async () => {
  const originalQuery = pool.query.bind(pool);
  pool.query = async () => ({ rows: [], rowCount: 0 });

  try {
    const app = createApp();
    const token = jwt.sign({ userId: 99 }, process.env.JWT_SECRET);
    const res = await request(app)
      .put('/api/readings/123')
      .set('Authorization', `Bearer ${token}`)
      .send({ reading_date: '2026-12-16', slot: 'morning', value: 105 });

    assert.equal(res.status, 404);
  } finally {
    pool.query = originalQuery;
  }
});
