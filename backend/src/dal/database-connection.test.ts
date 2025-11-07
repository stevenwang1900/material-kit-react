import { db } from './database-connection';

describe('Database Connection', () => {
  afterAll(async () => {
    await db.close();
  });

  it('should be a singleton instance', () => {
    const db1 = require('./database-connection').db;
    const db2 = require('./database-connection').db;
    expect(db1).toBe(db2);
  });

  it('should check health status', async () => {
    const isHealthy = await db.checkHealth();
    expect(typeof isHealthy).toBe('boolean');
  });

  it('should get pool status', () => {
    const poolStatus = db.getPoolStatus();
    expect(poolStatus).toHaveProperty('total');
    expect(poolStatus).toHaveProperty('idle');
    expect(poolStatus).toHaveProperty('waiting');
    expect(poolStatus).toHaveProperty('isHealthy');
  });

  it('should execute a simple query', async () => {
    const result = await db.query('SELECT 1 + 1 AS sum');
    expect(result.rows[0].sum).toBe(2);
  });

  it('should execute parameterized query', async () => {
    const result = await db.query('SELECT $1 + $2 AS sum', [2, 3]);
    expect(result.rows[0].sum).toBe(5);
  });

  it('should handle transactions', async () => {
    const result = await db.transaction(async (client) => {
      await client.query('CREATE TABLE IF NOT EXISTS test_transaction (id SERIAL PRIMARY KEY, name VARCHAR(50))');
      await client.query('INSERT INTO test_transaction (name) VALUES ($1)', ['test']);
      const res = await client.query('SELECT * FROM test_transaction WHERE name = $1', ['test']);
      await client.query('DROP TABLE test_transaction');
      return res.rows;
    });
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('test');
  });
});
