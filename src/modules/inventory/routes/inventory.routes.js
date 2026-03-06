const express = require('express');
const inventoryController = require('../controller/inventory.controller');
const { auth, authorize } = require('../../../middlewares/auth.middleware');

const router = express.Router();

router.get('/check', inventoryController.checkStock);

// Admin only routes
router.post('/add', auth, authorize('admin'), inventoryController.addStock);

module.exports = router;
