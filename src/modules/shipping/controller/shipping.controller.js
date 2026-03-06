const shippingService = require('../service/shipping.service');
const ApiResponse = require('../../../utils/ApiResponse');

class ShippingController {
    async getByCountry(req, res, next) {
        try {
            const shipping = await shippingService.getShippingByCountry(req.params.country);
            res.status(200).json(new ApiResponse(200, shipping, 'Shipping methods fetched'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ShippingController();
