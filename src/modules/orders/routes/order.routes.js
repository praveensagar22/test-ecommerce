const express = require('express');
const orderController = require('../controller/order.controller');
const { auth } = require('../../../middlewares/auth.middleware');

const router = express.Router();

/**
 * @openapi
 * /orders/checkout:
 *   post:
 *     summary: Checkout items in cart
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Order created
 */
router.post('/checkout', auth, orderController.checkout);

/**
 * @openapi
 * /orders/{id}/ship:
 *   post:
 *     summary: Mark order as shipped (Admin)
 *     tags: [Orders]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Order shipped
 */
router.post('/:id/ship', auth, orderController.shipOrder);

/**
 * @openapi
 * /orders/{id}/track:
 *   get:
 *     summary: Track order status
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Tracking details
 */
router.get('/:id/track', orderController.getTrackingStatus);

module.exports = router;
