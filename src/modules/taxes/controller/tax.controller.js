const taxService = require('../service/tax.service');
const ApiResponse = require('../../../utils/ApiResponse');

class TaxController {
    async getByCountry(req, res, next) {
        try {
            const tax = await taxService.getTaxByCountry(req.params.country);
            res.status(200).json(new ApiResponse(200, tax, 'Tax rules fetched'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new TaxController();
