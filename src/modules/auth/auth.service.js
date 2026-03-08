// auth service
exports.authenticate = (credentials) => {
  return credentials.username === 'admin';
};
