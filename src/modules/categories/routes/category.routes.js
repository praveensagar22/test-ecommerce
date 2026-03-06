const express = require('express');
const categoryController = require('../controller/category.controller');
const { auth, authorize } = require('../../../middlewares/auth.middleware');

const router = express.Router();

router.get('/', categoryController.getAll);
router.get('/:slug', categoryController.getBySlug);

// Admin only routes
router.post('/', auth, authorize('admin'), categoryController.create);

module.exports = router;
