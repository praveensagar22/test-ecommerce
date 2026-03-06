const express = require('express');
const userController = require('../controller/user.controller');
const { auth } = require('../../../middlewares/auth.middleware');

const router = express.Router();

router.get('/profile', auth, userController.getProfile);
router.put('/profile', auth, userController.updateProfile);

module.exports = router;
