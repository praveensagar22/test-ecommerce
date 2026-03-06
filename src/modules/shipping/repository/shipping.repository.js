const Shipping = require('../model/shipping.model');

class ShippingRepository {
    async findByCountry(country) {
        return await Shipping.findOne({ country });
    }

    async create(shippingData) {
        return await Shipping.create(shippingData);
    }

    async findAll() {
        return await Shipping.find();
    }
}

module.exports = new ShippingRepository();
