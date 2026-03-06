const cartService = require('../service/cart.service');
const ApiResponse = require('../../../utils/ApiResponse');

class CartController {
    // Helper to get userId or guestId from request
    getIdentifiers(req) {
        const userId = req.user ? req.user._id : null;
        const guestId = req.headers['x-guest-id'] || null;
        return { userId, guestId };
    }

    async getCart(req, res, next) {
        try {
            const { userId, guestId } = this.getIdentifiers(req);
            const cart = await cartService.getCart(userId, guestId);
            res.status(200).json(new ApiResponse(200, cart, 'Cart fetched'));
        } catch (error) {
            next(error);
        }
    }

    async addToCart(req, res, next) {
        try {
            const { userId, guestId } = this.getIdentifiers(req);
            const cart = await cartService.addToCart(userId, guestId, req.body);
            res.status(200).json(new ApiResponse(200, cart, 'Item added to cart'));
        } catch (error) {
            next(error);
        }
    }

    async applyCoupon(req, res, next) {
        try {
            const { userId, guestId } = this.getIdentifiers(req);
            const cart = await cartService.applyCoupon(userId, guestId, req.body.couponCode);
            res.status(200).json(new ApiResponse(200, cart, 'Coupon applied'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CartController();
