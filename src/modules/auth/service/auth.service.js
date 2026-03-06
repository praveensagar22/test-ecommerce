const jwt = require('jsonwebtoken');
const userRepository = require('../../users/repository/user.repository');
const ApiError = require('../../../utils/ApiError');

class AuthService {
    async register(userData) {
        const existingUser = await userRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new ApiError(400, 'Email already exists');
        }
        const user = await userRepository.create(userData);
        const token = this.generateToken(user._id, user.role);
        return { user, token };
    }

    async login(email, password) {
        const user = await userRepository.findByEmail(email);
        if (!user || !(await user.comparePassword(password))) {
            throw new ApiError(401, 'Invalid email or password');
        }
        const token = this.generateToken(user._id, user.role);
        return { user: { id: user._id, email: user.email, role: user.role }, token };
    }

    generateToken(id, role) {
        return jwt.sign({ id, role }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRE,
        });
    }
}

module.exports = new AuthService();
