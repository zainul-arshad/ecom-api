// Prisma client instance used across the application
const { PrismaClient } = require('@prisma/client');

// create a single shared client instance (Prisma recommends one per app)
const prisma = new PrismaClient();

module.exports = prisma; // import this in services/controllers when you need DB access

