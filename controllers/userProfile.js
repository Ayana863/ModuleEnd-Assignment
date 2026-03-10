const users = require('../models/user');

exports.getUserProfile = async (req, res) => {
  const user = await users.findById(req.user._id).select('-password')
  if(user) res.json(user);
  else res.status(404).json({ message: 'User not found' })
}

exports.updateUserProfile = async (req, res) => {
  const user = await users.findById(req.user._id)
  if(user){
    user.name = req.body.name || user.name
    user.email = req.body.email || user.email
    if(req.body.password) user.password = req.body.password
    const updatedUser = await user.save()
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email
    });
  } else res.status(404).json({ message: 'User not found' })
}

exports.getAllUsers = async (req, res) => {
  const users = await users.find({}).select('-password')
  res.json(users);
}

exports.deleteUser = async (req, res) => {
  const user = await users.findById(req.params.id)
  if(!user) return res.status(404).json({ message: 'User not found' })
  await user.remove()
  res.json({ message: 'User removed' })
}