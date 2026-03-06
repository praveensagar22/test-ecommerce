const express = require('express');
const taxController = require('../controller/tax.controller');

const router = express.Router();

router.get('/:country', taxController.getByCountry);

module.exports = router;
