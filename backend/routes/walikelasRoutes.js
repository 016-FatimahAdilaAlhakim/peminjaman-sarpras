const express = require('express');
const router = express.Router();
const walikelasController = require('../controllers/walikelasController');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');

router.get('/', walikelasController.getAllWalikelas);
router.get('/:id', walikelasController.getAllWalikelasById);
router.post('/', verifyToken, verifyAdmin, walikelasController.createWalikelas);
router.put('/:id', verifyToken, verifyAdmin, walikelasController.updateWalikelas);
router.delete('/:id', verifyAdmin, walikelasController.deleteWalikelas);

module.exports = router;