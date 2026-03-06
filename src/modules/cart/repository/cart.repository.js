const Cart = require('../model/cart.model');

class CartRepository {
    async findByUserId(userId) {
        return await Cart.findOne({ userId }).populate('items.productId');
    }

    async findByGuestId(guestId) {
        return await Cart.findOne({ guestId }).populate('items.productId');
    }

    async create(cartData) {
        return await Cart.create(cartData);
    }

    async update(id, cartData) {
        return await Cart.findByIdAndUpdate(id, cartData, { new: true }).populate('items.productId');
    }

    async delete(id) {
        return await Cart.findByIdAndDelete(id);
    }
}

module.exports = new CartRepository();
