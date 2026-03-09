// auth controller

const authService = require('./auth.service');
const env = require('../../config/env');
const jwt = require('jsonwebtoken');

/**
 * POST /auth/login
 * body: { email, password }
 */
exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const user = await authService.authenticate({ email, password });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      env.jwtSecret,
      { expiresIn: '1h' }
    );

    return res.json({ token, user });
  } catch (err) {
    console.error('login error', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
