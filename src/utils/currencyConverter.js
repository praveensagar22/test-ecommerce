const axios = require('axios');
const logger = require('../config/logger');

class CurrencyConverter {
    constructor() {
        this.rates = {
            USD: 0.012,
            EUR: 0.011,
            GBP: 0.0094,
            AUD: 0.018,
            CAD: 0.016,
        };
        this.lastUpdated = null;
    }

    async fetchRates() {
        try {
            // In a real production app, use a real API like currencyapi.com or openexchangerates.org
            // For now, we use hardcoded rates as a fallback
            // const response = await axios.get('https://api.exchangerate-api.com/v4/latest/INR');
            // this.rates = response.data.rates;
            this.lastUpdated = new Date();
            logger.info('Currency rates updated (Mocked)');
        } catch (error) {
            logger.error('Error fetching currency rates:', error);
        }
    }

    convert(amount, targetCurrency) {
        if (targetCurrency === 'INR') return amount;
        const rate = this.rates[targetCurrency];
        if (!rate) return amount;
        return Number((amount * rate).toFixed(2));
    }
}

module.exports = new CurrencyConverter();
