const userService = require('../service/user.service');
const ApiResponse = require('../../../utils/ApiResponse');

class UserController {
    async getProfile(req, res, next) {
        try {
            const user = await userService.getProfile(req.user._id);
            res.status(200).json(new ApiResponse(200, user, 'User profile fetched successfully'));
        } catch (error) {
            next(error);
        }
    }

    async updateProfile(req, res, next) {
        try {
            const user = await userService.updateProfile(req.user._id, req.body);
            res.status(200).json(new ApiResponse(200, user, 'User profile updated successfully'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UserController();
