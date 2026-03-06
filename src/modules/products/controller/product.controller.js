const productService = require('../service/product.service');
const ApiResponse = require('../../../utils/ApiResponse');

class ProductController {
    async create(req, res, next) {
        try {
            const product = await productService.createProduct(req.body);
            res.status(201).json(new ApiResponse(201, product, 'Product created successfully'));
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const { category, brand, minPrice, maxPrice, page, limit } = req.query;
            const filters = {
                ...(category && { categoryId: category }),
                ...(brand && { brand }),
                status: 'active'
            };

            const products = await productService.listProducts(filters, parseInt(page), parseInt(limit));
            res.status(200).json(new ApiResponse(200, products, 'Products fetched successfully'));
        } catch (error) {
            next(error);
        }
    }

    async getBySlug(req, res, next) {
        try {
            const product = await productService.getProductBySlug(req.params.slug);
            res.status(200).json(new ApiResponse(200, product, 'Product fetched successfully'));
        } catch (error) {
            next(error);
        }
    }

    async search(req, res, next) {
        try {
            const searchService = require('../service/search.service');
            const results = await searchService.searchProducts(req.query);
            res.status(200).json(new ApiResponse(200, results, 'Search results fetched successfully'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ProductController();
