const authService = require('../service/auth.service');
const ApiResponse = require('../../../utils/ApiResponse');

class AuthController {
    async register(req, res, next) {
        try {
            const { user, token } = await authService.register(req.body);
            res.status(201).json(new ApiResponse(201, { user, token }, 'User registered successfully'));
        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const { user, token } = await authService.login(email, password);
            res.status(200).json(new ApiResponse(200, { user, token }, 'Login successful'));
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthController();
