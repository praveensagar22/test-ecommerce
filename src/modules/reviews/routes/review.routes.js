const express = require('express');
const reviewController = require('../controller/review.controller');
const { auth } = require('../../../middlewares/auth.middleware');

const router = express.Router();

router.get('/product/:productId', reviewController.getByProduct);
router.post('/', auth, reviewController.create);

module.exports = router;
