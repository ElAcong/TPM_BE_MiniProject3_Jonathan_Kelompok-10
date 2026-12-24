const express = require('express');
const router = express.Router();

const {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');

const { validateIdParam, validateCategory } = require('../middlewares/validator');

// Endpoint: /api/categories
router.get('/', getAllCategories);
router.get('/:id', validateIdParam, getCategoryById);
router.post('/', validateCategory, createCategory);
router.put('/:id', validateIdParam, validateCategory, updateCategory);
router.delete('/:id', validateIdParam, deleteCategory);

module.exports = router;