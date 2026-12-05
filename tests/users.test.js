const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db');

describe('POST /users', () => {
  const testEmail = 'testuser@example.com';

  afterEach(async () => {
    await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
  });

  afterAll(async () => {
    await pool.end();
  });

  it('creates a user and stores it in the database', async () => {
    const res = await request(app)
      .post('/users')
      .send({ name: 'Test User', email: testEmail, password: 'secret123' });

    expect(res.statusCode).toBe(201);
    expect(res.body.email).toBe(testEmail);

    const result = await pool.query('SELECT * FROM users WHERE email = $1', [testEmail]);
    expect(result.rows.length).toBe(1);
    expect(result.rows[0].name).toBe('Test User');
  });
});