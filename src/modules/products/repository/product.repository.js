const Product = require('../model/product.model');

class ProductRepository {
    async create(productData) {
        return await Product.create(productData);
    }

    async findAll(filter = {}, pagination = { skip: 0, limit: 10 }) {
        return await Product.find(filter)
            .populate('categoryId', 'name slug')
            .skip(pagination.skip)
            .limit(pagination.limit)
            .sort({ createdAt: -1 });
    }

    async findBySlug(slug) {
        return await Product.findOne({ slug, status: 'active' }).populate('categoryId', 'name slug');
    }

    async findById(id) {
        return await Product.findById(id).populate('categoryId', 'name slug');
    }

    async update(id, updateData) {
        return await Product.findByIdAndUpdate(id, updateData, { new: true });
    }

    async delete(id) {
        return await Product.findByIdAndDelete(id);
    }

    async updateStock(variantSku, quantityChange) {
        return await Product.findOneAndUpdate(
            { 'variants.sku': variantSku },
            { $inc: { 'variants.$.stock': quantityChange } },
            { new: true }
        );
    }
}

module.exports = new ProductRepository();
