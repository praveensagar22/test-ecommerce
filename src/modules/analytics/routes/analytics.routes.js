const express = require('express');
const analyticsController = require('../controller/analytics.controller');
const { auth, authorize } = require('../../../middlewares/auth.middleware');

const router = express.Router();

router.get('/dashboard', auth, authorize('admin'), analyticsController.getDashboard);

module.exports = router;
