const orderService = require('../service/order.service');
const ApiResponse = require('../../../utils/ApiResponse');

class OrderController {
    async checkout(req, res, next) {
        try {
            const userId = req.user._id;
            const result = await orderService.checkout(userId, null, req.body);
            res.status(200).json(new ApiResponse(200, result, 'Order created successfully'));
        } catch (error) {
            next(error);
        }
    }

    async shipOrder(req, res, next) {
        try {
            const order = await orderService.shipOrder(req.params.id);
            res.status(200).json(new ApiResponse(200, order, 'Order shipped and tracking generated'));
        } catch (error) {
            next(error);
        }
    }

    async getTrackingStatus(req, res, next) {
        try {
            const status = await orderService.getTrackingStatus(req.params.id);
            res.status(200).json(new ApiResponse(200, status, 'Tracking status fetched'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new OrderController();
