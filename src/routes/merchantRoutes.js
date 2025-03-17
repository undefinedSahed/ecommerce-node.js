const express = require('express');
const becomeMerchant = require('../controllers/merchantController');
const router = express.Router();


router.post('/become-merchant', becomeMerchant)


module.exports = router;