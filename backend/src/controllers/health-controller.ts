import { Request, Response } from 'express';
import { db } from '../dal/database-connection';
import logger from '../utils/logger';

class HealthController {
  /**
   * Check overall application health
   */
  public async checkHealth(req: Request, res: Response): Promise<void> {
    try {
      const dbHealth = await db.checkHealth();
      const poolStatus = db.getPoolStatus();

      const healthStatus = {
        status: dbHealth ? 'ok' : 'error',
        timestamp: new Date().toISOString(),
        database: {
          status: dbHealth ? 'connected' : 'disconnected',
          pool: poolStatus
        },
        uptime: process.uptime()
      };

      if (dbHealth) {
        res.status(200).json(healthStatus);
      } else {
        res.status(503).json(healthStatus);
      }
    } catch (error) {
      logger.error('Health check failed', { error });
      res.status(503).json({
        status: 'error',
        timestamp: new Date().toISOString(),
        database: {
          status: 'disconnected',
          error: (error as Error).message
        },
        uptime: process.uptime()
      });
    }
  }

  /**
   * Check database connection health specifically
   */
  public async checkDatabaseHealth(req: Request, res: Response): Promise<void> {
    try {
      const isHealthy = await db.checkHealth();
      const poolStatus = db.getPoolStatus();

      const dbHealthStatus = {
        status: isHealthy ? 'connected' : 'disconnected',
        timestamp: new Date().toISOString(),
        pool: poolStatus
      };

      if (isHealthy) {
        res.status(200).json(dbHealthStatus);
      } else {
        res.status(503).json(dbHealthStatus);
      }
    } catch (error) {
      logger.error('Database health check failed', { error });
      res.status(503).json({
        status: 'disconnected',
        timestamp: new Date().toISOString(),
        error: (error as Error).message
      });
    }
  }
}

export const healthController = new HealthController();
