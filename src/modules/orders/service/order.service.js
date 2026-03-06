const orderRepository = require('../repository/order.repository');
const cartRepository = require('../../cart/repository/cart.repository');
const Tax = require('../../taxes/model/tax.model');
const Shipping = require('../../shipping/model/shipping.model');
const paymentService = require('../../payments/service/payment.service');
const fedexService = require('../../shipping/service/fedex.service');
const ApiError = require('../../../utils/ApiError');

class OrderService {
    async checkout(userId, guestId, checkoutData) {
        const cart = await cartRepository.findByUserId(userId) || await cartRepository.findByGuestId(guestId);
        if (!cart || cart.items.length === 0) throw new ApiError(400, 'Cart is empty');

        const { shippingAddress, paymentMethod, shippingMethodName } = checkoutData;

        // 1. Calculate Shipping
        const shippingRules = await Shipping.findOne({ country: shippingAddress.country });
        if (!shippingRules) throw new ApiError(400, 'Shipping not available for this country');
        const method = shippingRules.methods.find(m => m.name === shippingMethodName);
        if (!method) throw new ApiError(400, 'Invalid shipping method');

        // 2. Calculate Tax
        const taxRule = await Tax.findOne({ country: shippingAddress.country });
        const taxRate = taxRule ? taxRule.taxRate : 0;
        const taxAmount = (cart.totalPrice * taxRate) / 100;

        // 3. Create Order
        const orderData = {
            userId,
            items: cart.items,
            totalPrice: cart.totalPrice + method.price + taxAmount,
            shippingAddress,
            shippingMethod: method.name,
            shippingCost: method.price,
            taxAmount,
            discountAmount: cart.discount,
            couponCode: cart.couponCode,
            paymentMethod,
        };

        const order = await orderRepository.create(orderData);

        // 4. Handle Payment Intent
        let paymentResponse = {};
        if (paymentMethod === 'stripe') {
            const intent = await paymentService.createStripeIntent(order.totalPrice, 'usd');
            order.paymentIntentId = intent.id;
            paymentResponse = { clientSecret: intent.client_secret };
        } else if (paymentMethod === 'razorpay') {
            const rpOrder = await paymentService.createRazorpayOrder(order.totalPrice, 'INR');
            order.paymentIntentId = rpOrder.id;
            paymentResponse = rpOrder;
        }

        await order.save();

        // 5. Clear Cart (In production, maybe only after successful payment)
        // await cartRepository.delete(cart._id);

        return { order, paymentResponse };
    }

    async shipOrder(orderId) {
        const order = await orderRepository.findById(orderId);
        if (!order) throw new ApiError(404, 'Order not found');
        if (order.orderStatus !== 'processing') {
            throw new ApiError(400, 'Order must be in processing state to be shipped');
        }

        const shipment = await fedexService.createShipment(order);

        order.trackingNumber = shipment.trackingNumber;
        order.orderStatus = 'shipped';
        await order.save();

        return order;
    }

    async getTrackingStatus(orderId) {
        const order = await orderRepository.findById(orderId);
        if (!order || !order.trackingNumber) {
            throw new ApiError(404, 'Tracking information not found for this order');
        }

        return await fedexService.trackPackage(order.trackingNumber);
    }
}

module.exports = new OrderService();
