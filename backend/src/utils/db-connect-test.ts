#!/usr/bin/env node
import { db } from '../dal/database-connection';
import logger from './logger';

const runConnectionTest = async () => {
  console.log('Running database connection test...');
  console.log('='.repeat(50));

  try {
    // Test connection
    const isConnected = await db.checkHealth();
    const poolStatus = db.getPoolStatus();

    console.log(`Connection Status: ${isConnected ? '✅ Connected' : '❌ Disconnected'}`);
    console.log('Pool Status:', poolStatus);

    if (isConnected) {
      // Test a simple query
      const result = await db.query('SELECT version()');
      console.log('PostgreSQL Version:', result.rows[0].version);
      console.log('✅ Query executed successfully');
    }

    console.log('='.repeat(50));
    console.log('Test completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Test failed:', (error as Error).message);
    logger.error('Database connection test failed', { error });
    console.log('='.repeat(50));
    process.exit(1);
  } finally {
    await db.close();
  }
};

runConnectionTest();
