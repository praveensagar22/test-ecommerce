const express = require('express');
const productController = require('../controller/product.controller');
const { auth, authorize } = require('../../../middlewares/auth.middleware');
const upload = require('../../../middlewares/upload.middleware');

const router = express.Router();

/**
 * @openapi
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of products
 */
router.get('/', productController.getAll);

/**
 * @openapi
 * /products/search:
 *   get:
 *     summary: Search products using Elasticsearch
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Search results
 */
router.get('/search', productController.search);

/**
 * @openapi
 * /products/{slug}:
 *   get:
 *     summary: Get product by slug
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Product details
 */
router.get('/:slug', productController.getBySlug);

// Admin only routes
router.post('/', auth, authorize('admin'), productController.create);
router.post('/upload-images', auth, authorize('admin'), upload.array('images', 5), (req, res) => {
    const filePaths = req.files.map(file => `/uploads/${file.filename}`);
    res.status(200).json({ success: true, urls: filePaths });
});

module.exports = router;
