const cartRepository = require('../repository/cart.repository');
const productRepository = require('../../products/repository/product.repository');
const couponService = require('../../coupons/service/coupon.service');
const ApiError = require('../../../utils/ApiError');

class CartService {
    async getCart(userId, guestId) {
        if (userId) return await cartRepository.findByUserId(userId);
        return await cartRepository.findByGuestId(guestId);
    }

    async addToCart(userId, guestId, itemData) {
        let cart = await this.getCart(userId, guestId);

        if (!cart) {
            cart = await cartRepository.create({ userId, guestId, items: [] });
        }

        const product = await productRepository.findById(itemData.productId);
        if (!product) throw new ApiError(404, 'Product not found');

        const variant = product.variants.find(v => v.sku === itemData.variantSku);
        if (!variant) throw new ApiError(404, 'Variant not found');

        const existingItemIndex = cart.items.findIndex(
            item => item.productId.toString() === itemData.productId && item.variantSku === itemData.variantSku
        );

        if (existingItemIndex > -1) {
            cart.items[existingItemIndex].quantity += itemData.quantity;
        } else {
            cart.items.push({
                ...itemData,
                price: variant.basePrice,
            });
        }

        this.calculateTotals(cart);
        return await cart.save();
    }

    calculateTotals(cart) {
        cart.totalPrice = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        // Apply discount logic will be called separately when coupon is applied
        cart.totalPrice -= cart.discount;
    }

    async applyCoupon(userId, guestId, couponCode) {
        const cart = await this.getCart(userId, guestId);
        if (!cart) throw new ApiError(404, 'Cart not found');

        const { coupon, discount } = await couponService.validateCoupon(couponCode, cart.totalPrice + cart.discount);

        cart.couponCode = couponCode;
        cart.discount = discount;
        this.calculateTotals(cart);

        return await cart.save();
    }
}

module.exports = new CartService();
