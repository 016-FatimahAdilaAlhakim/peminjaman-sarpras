const express = require('express');
const router = express.Router();
const pengumumanController = require('../controllers/pengumumanController');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');

router.use(verifyToken);
router.get('/', pengumumanController.getAllPengumuman);

// Admin only
router.post('/', verifyAdmin, pengumumanController.createPengumuman);
router.delete('/:id', verifyAdmin, pengumumanController.deletePengumuman);

module.exports = router;
