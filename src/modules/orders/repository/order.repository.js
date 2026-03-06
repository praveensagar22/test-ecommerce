const Order = require('../model/order.model');

class OrderRepository {
    async create(orderData) {
        return await Order.create(orderData);
    }

    async findById(id) {
        return await Order.findById(id).populate('userId', 'firstName lastName email');
    }

    async findByUserId(userId) {
        return await Order.find({ userId }).sort({ createdAt: -1 });
    }

    async updateStatus(id, orderStatus, paymentStatus) {
        const update = {};
        if (orderStatus) update.orderStatus = orderStatus;
        if (paymentStatus) update.paymentStatus = paymentStatus;
        return await Order.findByIdAndUpdate(id, update, { new: true });
    }
}

module.exports = new OrderRepository();
