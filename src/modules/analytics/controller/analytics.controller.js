const analyticsService = require('../service/analytics.service');
const ApiResponse = require('../../../utils/ApiResponse');

class AnalyticsController {
    async getDashboard(req, res, next) {
        try {
            const stats = await analyticsService.getDashboardStats();
            res.status(200).json(new ApiResponse(200, stats, 'Analytics fetched successfully'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AnalyticsController();
