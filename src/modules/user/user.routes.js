const express = require('express');
const router = express.Router();
const controller = require('./user.controller');
const auth = require('../auth/auth.middleware');

// public lookup by id
router.get('/:id', controller.getUser);

// authenticated "me" endpoint
router.get('/me', auth, controller.getMe);

module.exports = router;
