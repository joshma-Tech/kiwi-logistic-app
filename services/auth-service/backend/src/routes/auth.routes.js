// Create auth router
const express = require('express');
const router = express.Router();

// Create auth controller
const authController = require('../controllers/authController');

router.post('/login', authController.login);

module.exports = router;