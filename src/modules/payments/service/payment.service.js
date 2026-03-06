const Stripe = require('stripe');
const Razorpay = require('razorpay');
const logger = require('../../../config/logger');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

class PaymentService {
    async createStripeIntent(amount, currency = 'usd') {
        try {
            const intent = await stripe.paymentIntents.create({
                amount: Math.round(amount * 100), // convert to cents
                currency,
            });
            return intent;
        } catch (error) {
            logger.error('Stripe error:', error);
            throw error;
        }
    }

    async createRazorpayOrder(amount, currency = 'INR') {
        try {
            const options = {
                amount: Math.round(amount * 100), // convert to paise
                currency,
                receipt: `receipt_${Date.now()}`,
            };
            return await razorpay.orders.create(options);
        } catch (error) {
            logger.error('Razorpay error:', error);
            throw error;
        }
    }
}

module.exports = new PaymentService();
