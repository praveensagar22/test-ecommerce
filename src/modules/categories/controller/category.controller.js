const categoryService = require('../service/category.service');
const ApiResponse = require('../../../utils/ApiResponse');

class CategoryController {
    async create(req, res, next) {
        try {
            const category = await categoryService.createCategory(req.body);
            res.status(201).json(new ApiResponse(201, category, 'Category created successfully'));
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const categories = await categoryService.getAllCategories();
            res.status(200).json(new ApiResponse(200, categories, 'Categories fetched successfully'));
        } catch (error) {
            next(error);
        }
    }

    async getBySlug(req, res, next) {
        try {
            const category = await categoryService.getCategoryBySlug(req.params.slug);
            res.status(200).json(new ApiResponse(200, category, 'Category fetched successfully'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CategoryController();
