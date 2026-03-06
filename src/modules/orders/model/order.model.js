const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    variantSku: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    currency: { type: String, required: true },
});

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [orderItemSchema],
    totalPrice: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    shippingAddress: {
        street: String,
        city: String,
        state: String,
        country: String,
        zipCode: String,
    },
    shippingMethod: String,
    shippingCost: { type: Number, default: 0 },
    taxAmount: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 },
    couponCode: String,
    trackingNumber: String,
    carrier: { type: String, default: 'FedEx' },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
    orderStatus: {
        type: String,
        enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'],
        default: 'pending'
    },
    paymentIntentId: String, // Stripe/Razorpay reference
    paymentMethod: { type: String, enum: ['stripe', 'razorpay'] },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Order', orderSchema);
