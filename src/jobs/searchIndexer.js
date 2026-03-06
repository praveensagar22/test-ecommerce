const { Queue, Worker } = require('bullmq');
const redisClient = require('../config/redis');
const { esClient } = require('../config/elasticsearch');
const logger = require('../config/logger');

const searchIndexQueue = new Queue('search-index', { connection: redisClient });

const worker = new Worker('search-index', async (job) => {
    const { action, product } = job.data;

    try {
        if (action === 'index') {
            await esClient.index({
                index: 'products',
                id: product._id.toString(),
                document: {
                    name: product.name,
                    description: product.description,
                    brand: product.brand,
                    categoryId: product.categoryId,
                    slug: product.slug,
                    variants: product.variants.map(v => ({
                        sku: v.sku,
                        price: v.basePrice,
                        stock: v.stock
                    }))
                }
            });
            logger.info(`Product ${product._id} indexed in Elasticsearch`);
        } else if (action === 'delete') {
            await esClient.delete({
                index: 'products',
                id: product._id.toString()
            });
            logger.info(`Product ${product._id} removed from Elasticsearch`);
        }
    } catch (error) {
        logger.error(`Elasticsearch indexing failed for product ${product._id}:`, error);
    }
}, { connection: redisClient });

module.exports = { searchIndexQueue };
