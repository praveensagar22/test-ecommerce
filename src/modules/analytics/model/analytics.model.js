const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
    date: { type: Date, required: true, unique: true },
    orders: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 },
    visitors: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 },
    topSellingProducts: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantity: Number,
        revenue: Number,
    }],
}, {
    timestamps: true,
});

module.exports = mongoose.model('Analytics', analyticsSchema);
