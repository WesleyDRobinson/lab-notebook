import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
const envFile = process.env.NODE_ENV === 'production'
  ? '.env'
  : '.env.development';

dotenv.config({ path: path.resolve(process.cwd(), envFile) });

interface Config {
  env: string;
  port: number;
  mongodb: {
    uri: string;
    dbName: string;
  };
  api: {
    baseUrl: string;
    timeout: number;
  };
  cors: {
    origin: string | string[];
  };
  rateLimit: {
    windowMs: number;
    maxRequests: number;
  };
  logging: {
    level: string;
    format: string;
  };
  security: {
    jwtSecret: string;
    sessionSecret: string;
  };
}

const config: Config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/lab-notebook',
    dbName: process.env.MONGODB_DB_NAME || 'lab-notebook',
  },
  api: {
    baseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
    timeout: parseInt(process.env.API_TIMEOUT || '30000', 10),
  },
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  },
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'combined',
  },
  security: {
    jwtSecret: process.env.JWT_SECRET || 'dev-jwt-secret',
    sessionSecret: process.env.SESSION_SECRET || 'dev-session-secret',
  },
};

// Validate critical configuration
if (config.env === 'production') {
  if (config.security.jwtSecret === 'dev-jwt-secret') {
    throw new Error('JWT_SECRET must be set in production');
  }
  if (config.security.sessionSecret === 'dev-session-secret') {
    throw new Error('SESSION_SECRET must be set in production');
  }
}

export default config;
