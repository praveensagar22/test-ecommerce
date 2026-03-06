const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    sku: { type: String, required: true, unique: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, default: 0 },
    reservedQuantity: { type: Number, default: 0 },
    warehouseLocation: { type: String },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Inventory', inventorySchema);
