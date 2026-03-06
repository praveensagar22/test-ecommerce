const Coupon = require('../model/coupon.model');

class CouponRepository {
    async findByCode(code) {
        return await Coupon.findOne({ code, status: 'active' });
    }

    async incrementUsage(code) {
        return await Coupon.findOneAndUpdate(
            { code },
            { $inc: { usedCount: 1 } },
            { new: true }
        );
    }

    async create(couponData) {
        return await Coupon.create(couponData);
    }

    async findAll() {
        return await Coupon.find();
    }
}

module.exports = new CouponRepository();
