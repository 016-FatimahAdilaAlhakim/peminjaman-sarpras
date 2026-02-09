const express = require('express');
const router = express.Router();
const prasaranaController = require('../controllers/prasaranaController');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public route (Memudahkan testing di browser)
router.get('/', prasaranaController.getAllPrasarana);
router.get('/:id', prasaranaController.getPrasaranaById);

// Admin routes (Protected)
router.post('/', verifyToken, verifyAdmin, upload.single('image'), prasaranaController.createPrasarana);
router.put('/:id', verifyToken, verifyAdmin, upload.single('image'), prasaranaController.updatePrasarana);
router.delete('/:id', verifyToken, verifyAdmin, prasaranaController.deletePrasarana);

module.exports = router;
