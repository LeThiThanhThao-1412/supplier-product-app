const Supplier = require('../models/Supplier');

exports.getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render('suppliers/index', { suppliers });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getSupplierForm = (req, res) => {
  res.render('suppliers/new');
};

exports.createSupplier = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    await Supplier.create({ name, address, phone });
    res.redirect('/suppliers');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getEditForm = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    res.render('suppliers/edit', { supplier });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateSupplier = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    await Supplier.findByIdAndUpdate(req.params.id, { name, address, phone });
    res.redirect('/suppliers');
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteSupplier = async (req, res) => {
  try {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect('/suppliers');
  } catch (error) {
    res.status(500).send(error.message);
  }
};