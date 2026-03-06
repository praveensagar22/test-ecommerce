const Review = require('../model/review.model');

class ReviewRepository {
    async create(reviewData) {
        return await Review.create(reviewData);
    }

    async findByProductId(productId) {
        return await Review.find({ productId }).populate('userId', 'firstName lastName');
    }
}

module.exports = new ReviewRepository();
