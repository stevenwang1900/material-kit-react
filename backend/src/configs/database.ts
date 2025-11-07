import { z } from 'zod';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

// Load environment variables from .env file
dotenv.config({
  path: path.resolve(__dirname, '../../.env')
});

// Database configuration schema
export const DatabaseConfigSchema = z.object({
  HOST: z.string().default('localhost'),
  PORT: z.number().int().default(5432),
  NAME: z.string().default('test'),
  USER: z.string().default('steven'),
  PASSWORD: z.string().optional(),
  SSL: z.boolean().default(false),
  MAX_CONNECTIONS: z.number().int().min(1).max(100).default(20),
  MIN_CONNECTIONS: z.number().int().min(0).max(100).default(5),
  IDLE_TIMEOUT: z.number().int().min(1000).default(30000),
  CONNECTION_TIMEOUT: z.number().int().min(1000).default(10000),
  RETRY_ATTEMPTS: z.number().int().min(0).default(3),
  RETRY_DELAY: z.number().int().min(100).default(500),
  SLOW_QUERY_THRESHOLD: z.number().int().min(100).default(500)
});

export type DatabaseConfig = z.infer<typeof DatabaseConfigSchema>;

// Load and validate database configuration
export const loadDatabaseConfig = (): DatabaseConfig => {
  const configObject = {
    HOST: process.env.DB_HOST || 'localhost',
    PORT: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
    NAME: process.env.DB_NAME || 'test',
    USER: process.env.DB_USER || 'steven',
    PASSWORD: process.env.DB_PASSWORD,
    SSL: process.env.DB_SSL === 'true',
    MAX_CONNECTIONS: process.env.DB_MAX_CONNECTIONS ? parseInt(process.env.DB_MAX_CONNECTIONS, 10) : 20,
    MIN_CONNECTIONS: process.env.DB_MIN_CONNECTIONS ? parseInt(process.env.DB_MIN_CONNECTIONS, 10) : 5,
    IDLE_TIMEOUT: process.env.DB_IDLE_TIMEOUT ? parseInt(process.env.DB_IDLE_TIMEOUT, 10) : 30000,
    CONNECTION_TIMEOUT: process.env.DB_CONNECTION_TIMEOUT ? parseInt(process.env.DB_CONNECTION_TIMEOUT, 10) : 10000,
    RETRY_ATTEMPTS: process.env.DB_RETRY_ATTEMPTS ? parseInt(process.env.DB_RETRY_ATTEMPTS, 10) : 3,
    RETRY_DELAY: process.env.DB_RETRY_DELAY ? parseInt(process.env.DB_RETRY_DELAY, 10) : 500,
    SLOW_QUERY_THRESHOLD: process.env.DB_SLOW_QUERY_THRESHOLD ? parseInt(process.env.DB_SLOW_QUERY_THRESHOLD, 10) : 500
  };

  try {
    return DatabaseConfigSchema.parse(configObject);
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(`Database configuration validation failed: ${error.errors.map(e => e.message).join(', ')}`);
    }
    throw error;
  }
};

// Export the loaded configuration
export const databaseConfig = loadDatabaseConfig();
