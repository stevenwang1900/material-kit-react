import { Pool, PoolConfig, QueryResult } from 'pg';
import { databaseConfig } from '../configs/database';
import logger from '../utils/logger';

class DatabaseConnection {
  private static instance: DatabaseConnection;
  private pool: Pool;
  private isHealthy: boolean = false;

  private constructor() {
    const poolConfig: PoolConfig = {
      host: databaseConfig.HOST,
      port: databaseConfig.PORT,
      database: databaseConfig.NAME,
      user: databaseConfig.USER,
      password: databaseConfig.PASSWORD,
      max: databaseConfig.MAX_CONNECTIONS,
      min: databaseConfig.MIN_CONNECTIONS,
      idleTimeoutMillis: databaseConfig.IDLE_TIMEOUT,
      connectionTimeoutMillis: databaseConfig.CONNECTION_TIMEOUT,
      ssl: databaseConfig.SSL
    };

    this.pool = new Pool(poolConfig);

    // Set up event listeners
    this.pool.on('error', (err) => {
      logger.error('Unexpected error on idle database connection', err);
      this.isHealthy = false;
    });

    this.pool.on('connect', () => {
      logger.debug('New database connection established');
    });

    this.pool.on('acquire', () => {
      logger.debug('Database connection acquired from pool');
    });

    this.pool.on('release', () => {
      logger.debug('Database connection released back to pool');
    });
  }

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  /**
   * Execute a SQL query with parameterized values
   * @param text SQL query text
   * @param values Parameter values
   * @returns Query result
   */
  public async query<T = any>(text: string, values?: any[]): Promise<QueryResult<T>> {
    const startTime = Date.now();
    let result: QueryResult<T>;

    try {
      result = await this.pool.query(text, values);
      const executionTime = Date.now() - startTime;

      if (executionTime > databaseConfig.SLOW_QUERY_THRESHOLD) {
        logger.warn(
          `Slow query detected: ${executionTime}ms - ${text}`,
          { values, executionTime }
        );
      } else {
        logger.debug(`Query executed in ${executionTime}ms: ${text}`, { values });
      }

      return result;
    } catch (error) {
      logger.error('Database query failed', { error, query: text, values });
      throw error;
    }
  }

  /**
   * Execute a transaction with multiple queries
   * @param callback Transaction callback
   * @returns Transaction result
   */
  public async transaction<T = any>(callback: (client: any) => Promise<T>): Promise<T> {
    const client = await this.pool.connect();
    let result: T;

    try {
      await client.query('BEGIN');
      result = await callback(client);
      await client.query('COMMIT');
      return result;
    } catch (error) {
      await client.query('ROLLBACK');
      logger.error('Database transaction failed', { error });
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Check database connection health
   * @returns True if connection is healthy, false otherwise
   */
  public async checkHealth(): Promise<boolean> {
    try {
      await this.pool.query('SELECT 1');
      this.isHealthy = true;
      return true;
    } catch (error) {
      logger.error('Database health check failed', { error });
      this.isHealthy = false;
      return false;
    }
  }

  /**
   * Get connection pool status
   * @returns Pool status information
   */
  public getPoolStatus(): {
    total: number;
    idle: number;
    waiting: number;
    isHealthy: boolean;
  } {
    const poolStats = this.pool['_clients'].reduce(
      (stats: { idle: number; active: number }, client: any) => {
        if (client['_idle']) {
          stats.idle++;
        } else {
          stats.active++;
        }
        return stats;
      },
      { idle: 0, active: 0 }
    );

    return {
      total: this.pool['_clients'].length,
      idle: poolStats.idle,
      waiting: this.pool['_pendingRequests'].length,
      isHealthy: this.isHealthy
    };
  }

  /**
   * Close all database connections
   */
  public async close(): Promise<void> {
    await this.pool.end();
    logger.info('Database connection pool closed');
  }
}

// Export the singleton instance
export const db = DatabaseConnection.getInstance();
