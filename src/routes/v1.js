const express = require('express');
const router = express.Router();

// import user and auth routes
const authRoutes = require('../modules/auth/auth.routes');
const userRoutes = require('../modules/user/user.routes');

// version‑1 route mount points
router.use('/auth', authRoutes);   // login/registration
router.use('/user', userRoutes);

module.exports = router;
