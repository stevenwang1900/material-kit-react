import request from 'supertest';
import app from '../main';

describe('Health Controller', () => {
  afterAll(async () => {
    // Close the app
    const server = app.listen();
    server.close();
  });

  it('should return health status', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status');
    expect(response.body).toHaveProperty('database');
    expect(response.body).toHaveProperty('uptime');
  });

  it('should return database health status', async () => {
    const response = await request(app).get('/api/health/db');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status');
    expect(response.body).toHaveProperty('pool');
  });
});
