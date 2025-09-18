const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('supplierId');
    res.render('products/index', { products });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getProductForm = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render('products/new', { suppliers });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    await Product.create({ name, price, quantity, supplierId });
    res.redirect('/products');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getEditForm = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('supplierId');
    const suppliers = await Supplier.find();
    res.render('products/edit', { product, suppliers });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    await Product.findByIdAndUpdate(req.params.id, { name, price, quantity, supplierId });
    res.redirect('/products');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/products');
  } catch (error) {
    res.status(500).send(error.message);
  }
};