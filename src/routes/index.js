const express = require('express');
const router = express.Router();

const categoryRoutes = require('./categoryRoutes');
const orderRoutes = require('./orderRoutes');

// Endpoint cek status server (Health Check)
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'BangunSupply REST API berjalan normal!',
  });
});

// Daftarkan rute untuk masing-masing resource
router.use('/categories', categoryRoutes);
router.use('/orders', orderRoutes);

module.exports = router;