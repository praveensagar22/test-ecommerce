const shippingRepository = require('../repository/shipping.repository');
const fedexService = require('./fedex.service');

class ShippingService {
    async getShippingByCountry(country) {
        return await shippingRepository.findByCountry(country);
    }

    async createFedexShipment(order) {
        return await fedexService.createShipment(order);
    }
}

module.exports = new ShippingService();
