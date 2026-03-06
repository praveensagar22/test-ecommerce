const express = require('express');
const shippingController = require('../controller/shipping.controller');

const router = express.Router();

router.get('/:country', shippingController.getByCountry);

module.exports = router;
