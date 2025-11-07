import { Express, Router } from 'express';
import { healthController } from '../controllers/health-controller';

const router = Router();

// Health check routes
router.get('/health', healthController.checkHealth);
router.get('/health/db', healthController.checkDatabaseHealth);

export const registerRoutes = (app: Express): void => {
  app.use('/api', router);
};
