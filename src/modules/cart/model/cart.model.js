const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    variantSku: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
});

const cartSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    guestId: { type: String, default: null }, // Unique ID for guest cart
    items: [cartItemSchema],
    couponCode: { type: String, default: null },
    discount: { type: Number, default: 0 },
    totalPrice: { type: Number, default: 0 },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Cart', cartSchema);
