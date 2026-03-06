const inventoryService = require('../service/inventory.service');
const ApiResponse = require('../../../utils/ApiResponse');

class InventoryController {
    async addStock(req, res, next) {
        try {
            const { sku, quantity, warehouseLocation } = req.body;
            const inventory = await inventoryService.addStock(sku, quantity, warehouseLocation);
            res.status(200).json(new ApiResponse(200, inventory, 'Stock updated successfully'));
        } catch (error) {
            next(error);
        }
    }

    async checkStock(req, res, next) {
        try {
            const { sku, quantity } = req.query;
            const isAvailable = await inventoryService.checkAvailability(sku, parseInt(quantity));
            res.status(200).json(new ApiResponse(200, { isAvailable }, 'Stock status fetched'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new InventoryController();
