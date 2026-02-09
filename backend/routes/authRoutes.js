const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/authMiddleware');

// Route login
router.post('/login', authController.login);

// Route register (untuk testing/seeding user)
router.post('/register', authController.register);

// Route cek user saat ini
router.get('/me', verifyToken, authController.getMe);

module.exports = router;
