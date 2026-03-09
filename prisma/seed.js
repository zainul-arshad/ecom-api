require('dotenv/config');
const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');

// reuse hashing logic from utils so seed and auth are consistent
const { hashPassword } = require('../src/utils/password');

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set');
}

const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
const prisma = new PrismaClient({ adapter });


async function main() {
  const seedEmail = process.env.SEED_USER_EMAIL || 'admin@ecom.local';
  const seedPassword = process.env.SEED_USER_PASSWORD || 'Admin@123';
  const seedName = process.env.SEED_USER_NAME || 'Admin User';
  const hashedPassword = hashPassword(seedPassword);

  const user = await prisma.user.upsert({
    where: { email: seedEmail },
    update: {
      name: seedName,
      password: hashedPassword,
    },
    create: {
      email: seedEmail,
      password: hashedPassword,
      name: seedName,
    },
  });

  console.log('Seeded user:', {
    id: user.id,
    email: user.email,
    name: user.name,
  });
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
