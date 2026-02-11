const bcrypt = require('bcrypt');
const User = require('../models/user.model');
const ApiError = require('../utils/apiError');

const getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            throw ApiError.notFound('User not found');
        }

        return res.json({
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt
        });
    } catch (error) {
        return next(error);
    }
};

const updateProfile = async (req, res, next) => {
    const { username, email, currentPassword, newPassword } = req.body;

    try {
        const user = await User.findById(req.user.id).select('+password');
        if (!user) {
            throw ApiError.notFound('User not found');
        }

        if (username) {
            user.username = username;
        }

        if (email) {
            user.email = email;
        }

        if (newPassword) {
            if (!currentPassword) {
                throw ApiError.badRequest('currentPassword is required to set newPassword');
            }

            const isValidCurrentPassword = await bcrypt.compare(currentPassword, user.password);
            if (!isValidCurrentPassword) {
                throw ApiError.unauthorized('Current password is incorrect');
            }

            user.password = await bcrypt.hash(newPassword, 12);
        }

        await user.save();

        return res.json({
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt
        });
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    getProfile,
    updateProfile
};
