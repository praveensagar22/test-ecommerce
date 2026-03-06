const inventoryRepository = require('../repository/inventory.repository');
const productRepository = require('../../products/repository/product.repository');
const ApiError = require('../../../utils/ApiError');

class InventoryService {
    async addStock(sku, quantity, warehouseLocation) {
        const inventory = await inventoryRepository.updateStock(sku, quantity);
        if (warehouseLocation) {
            inventory.warehouseLocation = warehouseLocation;
            await inventory.save();
        }

        // Sync with Product variant stock
        await productRepository.updateStock(sku, quantity);

        return inventory;
    }

    async checkAvailability(sku, quantity) {
        const inventory = await inventoryRepository.findBySku(sku);
        return inventory && inventory.quantity >= quantity;
    }
}

module.exports = new InventoryService();
