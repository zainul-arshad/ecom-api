// user service (talks to database)

const prisma = require('../../config/db');

exports.findUser = async (id) => {
  if (!id) return null;
  const user = await prisma.user.findUnique({
    where: { id: Number(id) },
  });
  if (!user) return null;

  const { password, ...safe } = user;
  return safe;
};
