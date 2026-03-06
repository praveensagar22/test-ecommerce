const taxRepository = require('../repository/tax.repository');

class TaxService {
    async getTaxByCountry(country) {
        return await taxRepository.findByCountry(country);
    }
}

module.exports = new TaxService();
