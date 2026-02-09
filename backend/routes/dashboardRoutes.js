const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');

router.use(verifyToken);
router.use(verifyAdmin);

router.get('/stats', dashboardController.getDashboardStats);

module.exports = router;
