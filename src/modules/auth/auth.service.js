// auth service

const prisma = require('../../config/db');
const { verifyPassword } = require('../../utils/password');

/**
 * Verify a user's credentials.
 * @param {{email:string,password:string}} credentials
 * @returns {Promise<null|Object>} user object (without password) or null
 */
exports.authenticate = async (credentials) => {
  if (!credentials || !credentials.email || !credentials.password) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { email: credentials.email },
  });
  if (!user) return null;

  const valid = verifyPassword(credentials.password, user.password);
  if (!valid) return null;

  // strip password before returning
  const { password, ...safe } = user;
  return safe;
};
