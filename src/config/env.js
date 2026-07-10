import 'dotenv/config';

const isDocker = process.env.IN_DOCKER === 'true';
const defaultMongoUri = isDocker
  ? 'mongodb://host.docker.internal:27017/backend3'
  : 'mongodb://localhost:27017/backend3';

export const env = {
  port: Number(process.env.PORT) || 8080,
  nodeEnv: process.env.NODE_ENV || 'development',
  storeName: process.env.STORE_NAME || 'CoderShop',
  maintenance: process.env.MAINTENANCE === 'true',
  workers: Number(process.env.CLUSTER_WORKERS) || 2,
  isProd: process.env.NODE_ENV === 'production',
  enableDocs: process.env.ENABLE_DOCS === 'true',
  mongoUri: process.env.MONGO_URI || defaultMongoUri,
  mongoUriTest: process.env.MONGO_URI_TEST || 'mongodb://127.0.0.1:27017/backend3-test',
  seedDb: process.env.SEED_DB === 'true',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
};