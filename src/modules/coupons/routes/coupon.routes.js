const express = require('express');
const couponController = require('../controller/coupon.controller');
const couponRepository = require('../repository/coupon.repository'); // Fallback for simple routes
const ApiResponse = require('../../../utils/ApiResponse');
const { auth, authorize } = require('../../../middlewares/auth.middleware');

const router = express.Router();

router.post('/validate', couponController.validate);

router.get('/', auth, authorize('admin'), async (req, res, next) => {
    try {
        const coupons = await couponRepository.findAll();
        res.status(200).json(new ApiResponse(200, coupons, 'Coupons fetched'));
    } catch (error) {
        next(error);
    }
});

router.post('/', auth, authorize('admin'), async (req, res, next) => {
    try {
        const coupon = await couponRepository.create(req.body);
        res.status(201).json(new ApiResponse(201, coupon, 'Coupon created'));
    } catch (error) {
        next(error);
    }
});

module.exports = router;
