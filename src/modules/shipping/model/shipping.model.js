const mongoose = require('mongoose');

const shippingMethodSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    estimatedDays: { type: String },
});

const shippingSchema = new mongoose.Schema({
    country: { type: String, required: true, unique: true },
    methods: [shippingMethodSchema],
}, {
    timestamps: true,
});

module.exports = mongoose.model('Shipping', shippingSchema);
