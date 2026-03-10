const express = require('express');
const { protect, admin } = require('../middleware/authMiddleware');
const { getProducts, createProduct, getProductById, updateProduct, deleteProduct } = require('../controllers/productController');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

// GET all products
router.get('/', getProducts)
// POST new product (with image)
router.post('/', protect, admin, upload.single('image'), createProduct)

// GET product by ID
router.get('/:id', getProductById)

// PUT update product by ID (with optional new image)
router.put('/:id', protect, admin, upload.single('image'), updateProduct)

// DELETE product by ID
router.delete('/:id', protect, admin, deleteProduct)

module.exports = router