const Category = require('../model/category.model');

class CategoryRepository {
    async create(categoryData) {
        return await Category.create(categoryData);
    }

    async findAll() {
        return await Category.find({ status: 'active' }).populate('parent', 'name');
    }

    async findBySlug(slug) {
        return await Category.findOne({ slug, status: 'active' });
    }

    async findById(id) {
        return await Category.findById(id);
    }

    async update(id, updateData) {
        return await Category.findByIdAndUpdate(id, updateData, { new: true });
    }

    async delete(id) {
        return await Category.findByIdAndDelete(id);
    }
}

module.exports = new CategoryRepository();
