const crypto = require('crypto');

// hash format: scrypt$<salt>$<derivedKey>
// used by prisma/seed.js and authentication service

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derivedKey}`;
}

function verifyPassword(password, hashed) {
  if (typeof hashed !== 'string' || !hashed.startsWith('scrypt$')) {
    return false;
  }

  const parts = hashed.split('$');
  if (parts.length !== 3) return false;

  const [, salt, key] = parts;
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derivedKey, 'hex'));
}

module.exports = {
  hashPassword,
  verifyPassword,
};
