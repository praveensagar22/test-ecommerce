const reviewRepository = require('../repository/review.repository');

class ReviewService {
    async addReview(reviewData) {
        return await reviewRepository.create(reviewData);
    }

    async getProductReviews(productId) {
        return await reviewRepository.findByProductId(productId);
    }
}

module.exports = new ReviewService();
