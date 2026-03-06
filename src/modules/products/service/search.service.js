const { esClient } = require('../../../config/elasticsearch');

class SearchService {
    async searchProducts(params) {
        const { keyword, category, brand, minPrice, maxPrice, rating, sort, page = 1, limit = 10 } = params;

        const query = {
            bool: {
                must: [],
                filter: []
            }
        };

        if (keyword) {
            query.bool.must.push({
                multi_match: {
                    query: keyword,
                    fields: ['name^3', 'description', 'brand^2']
                }
            });
        }

        if (category) {
            query.bool.filter.push({ term: { categoryId: category } });
        }

        if (brand) {
            query.bool.filter.push({ term: { brand: brand } });
        }

        if (minPrice || maxPrice) {
            query.bool.filter.push({
                range: {
                    'variants.price': {
                        ...(minPrice && { gte: minPrice }),
                        ...(maxPrice && { lte: maxPrice })
                    }
                }
            });
        }

        const sortOption = {};
        if (sort) {
            const [field, order] = sort.split(':');
            sortOption[field] = { order: order || 'asc' };
        } else {
            sortOption['_score'] = { order: 'desc' };
        }

        const { body } = await esClient.search({
            index: 'products',
            from: (page - 1) * limit,
            size: limit,
            query,
            sort: [sortOption]
        });

        return {
            total: body.hits.total.value,
            products: body.hits.hits.map(hit => ({
                id: hit._id,
                ...hit._source
            }))
        };
    }
}

module.exports = new SearchService();
