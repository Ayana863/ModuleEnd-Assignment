const Product = require('../models/product');

exports.getRecommendations = async (req, res) => {
  const products = await Product.find({})
  const recommendations = products.sort(() => 0.5 - Math.random()).slice(0, 5)
  res.json(recommendations)
}