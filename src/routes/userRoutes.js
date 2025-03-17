const express = require('express');
const createUser = require('../controllers/userController');
const emailVerification = require('../controllers/emailVerificationController');
const loginManager = require('../controllers/loginController');
const router = express.Router();


router.post('/registration', createUser)
router.post('/registration/verification', emailVerification)
router.post('/login', loginManager)



module.exports = router;