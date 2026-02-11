const errorMiddleware = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.name === 'ValidationError') {
        return res.status(400).json({
            message: Object.values(err.errors)
                .map((item) => item.message)
                .join(', ')
        });
    }

    if (err.name === 'CastError') {
        return res.status(400).json({ message: 'Invalid identifier format' });
    }

    if (err.code === 11000) {
        const fieldName = Object.keys(err.keyPattern || {})[0] || 'field';
        return res.status(400).json({
            message: `${fieldName} already exists`
        });
    }

    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
        message: err.message || 'Server error'
    });
};

module.exports = errorMiddleware;
