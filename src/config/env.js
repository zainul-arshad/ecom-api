// Environment configuration
module.exports = {
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || 'development',

  // Prisma/DB connection URL (read from .env)
  databaseUrl: process.env.DATABASE_URL,

  // JWT secret used for signing tokens - set via environment
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
};
