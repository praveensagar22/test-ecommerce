const mongoose = require('mongoose');

const taxSchema = new mongoose.Schema({
    country: { type: String, required: true, unique: true },
    taxType: { type: String, required: true }, // e.g., GST, VAT
    taxRate: { type: Number, required: true }, // percentage
}, {
    timestamps: true,
});

module.exports = mongoose.model('Tax', taxSchema);
