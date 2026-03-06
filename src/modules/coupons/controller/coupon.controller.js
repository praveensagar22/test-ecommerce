const couponService = require('../service/coupon.service');
const ApiResponse = require('../../../utils/ApiResponse');

class CouponController {
    async validate(req, res, next) {
        try {
            const { code, orderValue } = req.body;
            const result = await couponService.validateCoupon(code, orderValue);
            res.status(200).json(new ApiResponse(200, result, 'Coupon is valid'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CouponController();
