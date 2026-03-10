const express = require('express');
const { protect, admin } = require('../middleware/authMiddleware');
const { getUserProfile, updateUserProfile, getAllUsers, deleteUser } = require('../controllers/userProfile');
const router = express.Router()

router.get('/profile', protect, getUserProfile)
router.put('/profile', protect, updateUserProfile)
router.get('/', protect, admin, getAllUsers)
router.delete('/:id', protect, admin, deleteUser)

module.exports = router