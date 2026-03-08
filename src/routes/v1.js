const express = require('express');
const router = express.Router();

// import user routes
const userRoutes = require('../modules/user/user.routes');

// Placeholder for API v1 routes
router.use('/userroutes', userRoutes);

module.exports = router;
