const express = require('express');
const {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
} = require('../controllers/orderController');
const authenticateToken = require('../middlewares/authMiddleware');
const { uploadSingleImage } = require('../middlewares/upload');

const router = express.Router();

router.get('/', getAllOrders);
router.get('/:id', getOrderById);
router.post('/', authenticateToken, uploadSingleImage, createOrder);
router.put('/:id', authenticateToken, uploadSingleImage, updateOrder);
router.delete('/:id', authenticateToken, deleteOrder);

module.exports = router;