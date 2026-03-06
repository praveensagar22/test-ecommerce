const express = require('express');
const paymentController = require('../controller/payment.controller');
const { auth } = require('../../../middlewares/auth.middleware');

const router = express.Router();

/**
 * @openapi
 * /payments/stripe/create-intent:
 *   post:
 *     summary: Create Stripe payment intent
 *     tags: [Payments]
 *     security: [{ bearerAuth: [] }]
 */
router.post('/stripe/create-intent', auth, paymentController.createStripeIntent);

/**
 * @openapi
 * /payments/razorpay/create-order:
 *   post:
 *     summary: Create Razorpay order
 *     tags: [Payments]
 *     security: [{ bearerAuth: [] }]
 */
router.post('/razorpay/create-order', auth, paymentController.createRazorpayOrder);

module.exports = router;
