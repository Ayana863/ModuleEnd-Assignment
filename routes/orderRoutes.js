const express = require('express');
const { protect, admin } = require('../middleware/authMiddleware');
const { createOrder, getUserOrders, updateOrderStatus } = require('../controllers/orderController');

const router = express.Router()
router.post('/', protect, createOrder)
router.get('/myorders', protect, getUserOrders)
router.put('/:id', protect, admin, updateOrderStatus)

module.exports = router

