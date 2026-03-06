const { Queue, Worker } = require('bullmq');
const redisClient = require('../config/redis');
const Order = require('../modules/orders/model/order.model');
const Analytics = require('../modules/analytics/model/analytics.model');
const logger = require('../config/logger');

const analyticsQueue = new Queue('analytics', { connection: redisClient });

const worker = new Worker('analytics', async (job) => {
    if (job.name === 'aggregate-daily') {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        try {
            const stats = await Order.aggregate([
                { $match: { createdAt: { $gte: today }, paymentStatus: 'paid' } },
                {
                    $group: {
                        _id: null,
                        totalOrders: { $sum: 1 },
                        totalRevenue: { $sum: '$totalPrice' }
                    }
                }
            ]);

            const { totalOrders = 0, totalRevenue = 0 } = stats[0] || {};

            await Analytics.findOneAndUpdate(
                { date: today },
                {
                    orders: totalOrders,
                    revenue: totalRevenue,
                    // visitors and conversionRate would come from other sources like middleware logs
                },
                { upsert: true, new: true }
            );

            logger.info('Daily analytics aggregated successfully');
        } catch (error) {
            logger.error('Analytics aggregation failed:', error);
        }
    }
}, { connection: redisClient });

module.exports = { analyticsQueue };
