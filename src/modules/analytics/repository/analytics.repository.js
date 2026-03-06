const Analytics = require('../model/analytics.model');

class AnalyticsRepository {
    async findByDate(date) {
        return await Analytics.findOne({ date });
    }

    async getRecent(limit = 7) {
        return await Analytics.find().sort({ date: -1 }).limit(limit);
    }
}

module.exports = new AnalyticsRepository();
