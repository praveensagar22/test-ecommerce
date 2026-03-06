const couponRepository = require('../repository/coupon.repository');
const ApiError = require('../../../utils/ApiError');

class CouponService {
    async validateCoupon(code, orderValue) {
        const coupon = await couponRepository.findByCode(code);
        if (!coupon) {
            throw new ApiError(404, 'Invalid coupon code');
        }

        if (new Date() > coupon.expiryDate) {
            throw new ApiError(400, 'Coupon has expired');
        }

        if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
            throw new ApiError(400, 'Coupon usage limit reached');
        }

        if (orderValue < coupon.minOrderValue) {
            throw new ApiError(400, `Minimum order value of ${coupon.minOrderValue} required`);
        }

        let discount = 0;
        if (coupon.type === 'percentage') {
            discount = (orderValue * coupon.value) / 100;
            if (coupon.maxDiscount && discount > coupon.maxDiscount) {
                discount = coupon.maxDiscount;
            }
        } else {
            discount = coupon.value;
        }

        return { coupon, discount };
    }
}

module.exports = new CouponService();
