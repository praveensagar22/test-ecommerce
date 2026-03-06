const reviewService = require('../service/review.service');
const ApiResponse = require('../../../utils/ApiResponse');

class ReviewController {
    async create(req, res, next) {
        try {
            const reviewData = { ...req.body, userId: req.user._id };
            const review = await reviewService.addReview(reviewData);
            res.status(201).json(new ApiResponse(201, review, 'Review added successfully'));
        } catch (error) {
            next(error);
        }
    }

    async getByProduct(req, res, next) {
        try {
            const reviews = await reviewService.getProductReviews(req.params.productId);
            res.status(200).json(new ApiResponse(200, reviews, 'Reviews fetched successfully'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ReviewController();
