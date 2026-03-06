const paymentService = require('../service/payment.service');
const ApiResponse = require('../../../utils/ApiResponse');

class PaymentController {
    async createStripeIntent(req, res, next) {
        try {
            const { amount, currency } = req.body;
            const intent = await paymentService.createStripeIntent(amount, currency);
            res.status(200).json(new ApiResponse(200, intent, 'Stripe intent created'));
        } catch (error) {
            next(error);
        }
    }

    async createRazorpayOrder(req, res, next) {
        try {
            const { amount, currency } = req.body;
            const order = await paymentService.createRazorpayOrder(amount, currency);
            res.status(200).json(new ApiResponse(200, order, 'Razorpay order created'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new PaymentController();
