const categoryRepository = require('../repository/category.repository');
const ApiError = require('../../../utils/ApiError');

class CategoryService {
    async createCategory(categoryData) {
        return await categoryRepository.create(categoryData);
    }

    async getAllCategories() {
        return await categoryRepository.findAll();
    }

    async getCategoryBySlug(slug) {
        const category = await categoryRepository.findBySlug(slug);
        if (!category) {
            throw new ApiError(404, 'Category not found');
        }
        return category;
    }
}

module.exports = new CategoryService();
