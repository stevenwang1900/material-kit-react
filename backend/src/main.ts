import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { registerRoutes } from './routes';
import { db } from './dal/database-connection';
import logger from './utils/logger';

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Register routes
registerRoutes(app);

// Start server
const server = app.listen(PORT, async () => {
  logger.info(`Server is running on port ${PORT}`);

  // Check database connection on startup
  try {
    const isDbConnected = await db.checkHealth();
    if (isDbConnected) {
      logger.info('Database connection established successfully');
    } else {
      logger.error('Failed to establish database connection');
    }
  } catch (error) {
    logger.error('Database connection check failed', { error });
  }
});

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received, shutting down gracefully');
  server.close();
  await db.close();
  process.exit(0);
});

process.on('SIGINT', async () => {
  logger.info('SIGINT received, shutting down gracefully');
  server.close();
  await db.close();
  process.exit(0);
});

export default app;
