const ApiError = require('../utils/apiError');

const notFoundMiddleware = (req, res, next) => {
    next(ApiError.notFound(`Route not found: ${req.originalUrl}`));
};

module.exports = notFoundMiddleware;
