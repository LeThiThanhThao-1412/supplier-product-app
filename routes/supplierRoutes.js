const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

// Tất cả routes cho nhà cung cấp
router.get('/', supplierController.getAllSuppliers);
router.get('/new', supplierController.getSupplierForm);
router.post('/', supplierController.createSupplier);
router.get('/:id/edit', supplierController.getEditForm);
router.put('/:id', supplierController.updateSupplier);
router.delete('/:id', supplierController.deleteSupplier);

module.exports = router;