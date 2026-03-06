const express = require('express');
const cartController = require('../controller/cart.controller');
const { auth } = require('../../../middlewares/auth.middleware');

const router = express.Router();

/**
 * @openapi
 * /cart:
 *   get:
 *     summary: Get current user cart
 *     tags: [Cart]
 *     responses:
 *       200:
 *         description: Cart details
 */
router.get('/', cartController.getCart.bind(cartController));

/**
 * @openapi
 * /cart/add:
 *   post:
 *     summary: Add item to cart
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [productId, quantity]
 *             properties:
 *               productId: { type: string }
 *               variantSku: { type: string }
 *               quantity: { type: number }
 *     responses:
 *       200:
 *         description: Item added
 */
router.post('/add', cartController.addToCart.bind(cartController));

/**
 * @openapi
 * /cart/apply-coupon:
 *   post:
 *     summary: Apply coupon to cart
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [couponCode]
 *             properties:
 *               couponCode: { type: string }
 *     responses:
 *       200:
 *         description: Coupon applied
 */
router.post('/apply-coupon', cartController.applyCoupon.bind(cartController));

module.exports = router;
