const express = require('express');
const router = express.Router();
const peminjamanController = require('../controllers/peminjamanController');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.get('/', peminjamanController.getAllPeminjaman);
router.get('/:id', peminjamanController.getPeminjamanById);
router.post('/', peminjamanController.createPeminjaman);
router.delete('/:id', peminjamanController.cancelPeminjaman); // Untuk user batalin / admin hapus

// Admin only routes
router.put('/:id/status', verifyAdmin, peminjamanController.updateStatus);

module.exports = router;
