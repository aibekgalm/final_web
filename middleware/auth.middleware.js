const jwt = require('jsonwebtoken');
const ApiError = require('../utils/apiError');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization || '';
    const bearerToken = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7)
        : null;
    const token = bearerToken || req.header('x-auth-token');

    if (!token) {
        return next(ApiError.unauthorized('Access denied. Token is missing.'));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = {
            id: decoded.userId,
            role: decoded.role
        };
        return next();
    } catch (error) {
        return next(ApiError.unauthorized('Invalid or expired token.'));
    }
};

module.exports = authMiddleware;
