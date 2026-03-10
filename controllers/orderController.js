const Order = require('../models/order');

exports.createOrder = async (req, res) => {
  const { products, totalPrice } = req.body
  const order = await Order.create({ user: req.user._id, products, totalPrice })
  res.status(201).json(order)
};

exports.getUserOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('products.product', 'name price')
  res.json(orders)
};

exports.updateOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id)
  if(!order) return res.status(404).json({ message: 'Order not found' })
  order.status = req.body.status
  await order.save()
  res.json(order)
}