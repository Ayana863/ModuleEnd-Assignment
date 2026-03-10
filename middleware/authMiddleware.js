const jwt = require('jsonwebtoken');
const users = require('../models/user');

const protect = async (req, res, next) => {
  let token
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1]
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = await users.findById(decoded.id).select('-password')
      next()
    } catch {
      res.status(401).json({ message: 'Not authorized' })
    }
  } else {
    res.status(401).json({ message: 'No token' })
  }
}

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') next()
  else res.status(403).json({ message: 'Admin only' })
}

module.exports = { protect, admin }