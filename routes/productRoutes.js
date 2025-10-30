const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Product Routes
router.get('/', productController.getAllProducts);
router.get('/products', productController.renderProductsPage);
router.post('/products/create', productController.createProduct);
router.get('/products/edit/:id', productController.getEditPage);
router.post('/products/update/:id', productController.updateProduct);
router.post('/products/delete/:id', productController.deleteProduct);
router.get('/products/search', productController.searchProducts);

module.exports = router;

