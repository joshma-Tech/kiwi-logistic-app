// Create auth router
const express = require('express');
const router = express.Router();

// Create auth controller
const authRequire = require('../middleware/requireAuth');
const authController = require('../controllers/authController');


router.post('/login', authController.login);
router.get('/me', authRequire, authController.me);

module.exports = router;