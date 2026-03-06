const productRepository = require('../repository/product.repository');
const currencyConverter = require('../../../utils/currencyConverter');
const ApiError = require('../../../utils/ApiError');

class ProductService {
    async createProduct(productData) {
        // Automatically calculate international prices if not provided
        productData.variants = productData.variants.map(variant => {
            if (!variant.internationalPrices) {
                variant.internationalPrices = {
                    USD: currencyConverter.convert(variant.basePrice, 'USD'),
                    EUR: currencyConverter.convert(variant.basePrice, 'EUR'),
                    GBP: currencyConverter.convert(variant.basePrice, 'GBP'),
                    AUD: currencyConverter.convert(variant.basePrice, 'AUD'),
                    CAD: currencyConverter.convert(variant.basePrice, 'CAD'),
                };
            }
            return variant;
        });

        const product = await productRepository.create(productData);

        // Add to search index queue
        const { searchIndexQueue } = require('../../../jobs/searchIndexer');
        await searchIndexQueue.add('index-product', { action: 'index', product });

        return product;
    }

    async getProductBySlug(slug) {
        const product = await productRepository.findBySlug(slug);
        if (!product) {
            throw new ApiError(404, 'Product not found');
        }
        return product;
    }

    async listProducts(filters, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        return await productRepository.findAll(filters, { skip, limit });
    }
}

module.exports = new ProductService();
