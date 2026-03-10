const Product = require('../models/product');

exports.getProducts = async (req, res) => {
  const keyword = req.query.keyword ? { name: { $regex: req.query.keyword, $options: 'i' } } : {}
  const products = await Product.find({ ...keyword })
  res.json(products)
};

exports.createProduct = async (req, res) => {
  const productData = req.body

  if (req.file) {
    productData.image = `http://localhost:5000/${req.file.path}`
  }

  const product = await Product.create(productData)
  res.status(201).json(product)
};
exports.getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id)
  if(product) res.json(product)
  else res.status(404).json({ message: 'Product not found' })
};

exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(product)
}

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id)
  res.json({ message: 'Product deleted' })
}