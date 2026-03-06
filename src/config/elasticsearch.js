const { Client } = require('@elastic/elasticsearch');
const logger = require('./logger');

const esClient = new Client({
    node: process.env.ELASTICSEARCH_NODE || 'http://localhost:9200',
});

const checkESConnection = async () => {
    try {
        await esClient.ping();
        logger.info('Elasticsearch Connected Successfully');
    } catch (error) {
        logger.error('Elasticsearch Connection Failed:', error);
    }
};

module.exports = { esClient, checkESConnection };
