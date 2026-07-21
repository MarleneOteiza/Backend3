import app from './app.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';
import { connectDB } from './config/db.js';
import { seedUsers } from './seeds/users.seed.js';

const PORT = env.port;

try {
  await connectDB();
  await seedUsers();
} catch (error) {
  logger.warn({ msg: 'Database initialization failed, continuing without DB', error: error.message });
}

app.listen(PORT, () => {
  logger.info({ msg: 'Server is running', port: PORT, environment: env.nodeEnv, store: env.storeName });
  console.log(`Server is running on port ${PORT}`);
  console.log(`Current environment: ${env.nodeEnv}`);
  console.log(`Active store: ${env.storeName}`);
});