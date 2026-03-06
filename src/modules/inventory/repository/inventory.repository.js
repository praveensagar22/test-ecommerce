const Inventory = require('../model/inventory.model');

class InventoryRepository {
    async findBySku(sku) {
        return await Inventory.findOne({ sku });
    }

    async updateStock(sku, quantityChange) {
        return await Inventory.findOneAndUpdate(
            { sku },
            { $inc: { quantity: quantityChange } },
            { new: true, upsert: true }
        );
    }

    async reserveStock(sku, quantity) {
        return await Inventory.findOneAndUpdate(
            { sku, quantity: { $gte: quantity } },
            {
                $inc: {
                    quantity: -quantity,
                    reservedQuantity: quantity
                }
            },
            { new: true }
        );
    }

    async releaseReservedStock(sku, quantity) {
        return await Inventory.findOneAndUpdate(
            { sku, reservedQuantity: { $gte: quantity } },
            { $inc: { reservedQuantity: -quantity } },
            { new: true }
        );
    }
}

module.exports = new InventoryRepository();
