const userRepository = require('../repository/user.repository');
const ApiError = require('../../../utils/ApiError');

class UserService {
    async getProfile(userId) {
        const user = await userRepository.findById(userId);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return user;
    }

    async updateProfile(userId, updateData) {
        // Prevent password updates through this method if you have a separate change-password endpoint
        delete updateData.password;
        delete updateData.role;

        const user = await userRepository.update(userId, updateData);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return user;
    }
}

module.exports = new UserService();
