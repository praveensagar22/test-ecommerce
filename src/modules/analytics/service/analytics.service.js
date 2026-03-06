const analyticsRepository = require('../repository/analytics.repository');

class AnalyticsService {
    async getDashboardStats() {
        return await analyticsRepository.getRecent();
    }
}

module.exports = new AnalyticsService();
