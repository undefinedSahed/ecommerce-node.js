const express = require('express');
const createProduct = require('../controllers/productController');
const checkForProductUpload = require('../helpers/merchantChecker');
const router = express.Router();

router.post('/uploadproduct', checkForProductUpload, createProduct);

module.exports = router;