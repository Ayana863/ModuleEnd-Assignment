const users = require('../models/user');
const jwt = require('jsonwebtoken');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' })

// REGISTER 
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    // Default role to 'user' if not provided
    const userRole = role || "user"

    // check if user exists
    const userExists = await users.findOne({ email })

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' })
    }

    // create user
    const user = await users.create({
      name,
      email,
      password,
      role: userRole
    })

    res.status(201).json({
      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Server Error" })
  }
};

// login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await users.findOne({ email })

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const isMatch = await user.matchPassword(password)

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    res.json({
      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" })
  }
}
