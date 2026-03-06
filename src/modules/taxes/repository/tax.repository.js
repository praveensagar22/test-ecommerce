const Tax = require('../model/tax.model');

class TaxRepository {
    async findByCountry(country) {
        return await Tax.findOne({ country });
    }

    async create(taxData) {
        return await Tax.create(taxData);
    }

    async findAll() {
        return await Tax.find();
    }
}

module.exports = new TaxRepository();
