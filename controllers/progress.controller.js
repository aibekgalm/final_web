const mongoose = require('mongoose');
const Progress = require('../models/progress.model');
const ApiError = require('../utils/apiError');
const { recalculateUserGoalProgress } = require('../utils/goalProgress');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const canAccessProgress = (user, progress) => (
    user.role === 'admin' || progress.userId.toString() === user.id
);

const createProgress = async (req, res, next) => {
    try {
        const progress = await Progress.create({
            ...req.body,
            userId: req.user.id
        });
        await recalculateUserGoalProgress(req.user.id);
        return res.status(201).json(progress);
    } catch (error) {
        return next(error);
    }
};

const getProgress = async (req, res, next) => {
    try {
        const filter = req.user.role === 'admin' && req.query.scope === 'all'
            ? {}
            : { userId: req.user.id };

        const progress = await Progress.find(filter).sort({ recordedAt: -1 });
        return res.json(progress);
    } catch (error) {
        return next(error);
    }
};

const updateProgress = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid progress id');
        }

        const progress = await Progress.findById(req.params.id);
        if (!progress) {
            throw ApiError.notFound('Progress entry not found');
        }

        if (!canAccessProgress(req.user, progress)) {
            throw ApiError.forbidden('You do not have access to update this progress entry');
        }

        Object.assign(progress, req.body);
        await progress.save();
        await recalculateUserGoalProgress(progress.userId);

        return res.json(progress);
    } catch (error) {
        return next(error);
    }
};

const deleteProgress = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid progress id');
        }

        const progress = await Progress.findById(req.params.id);
        if (!progress) {
            throw ApiError.notFound('Progress entry not found');
        }

        if (!canAccessProgress(req.user, progress)) {
            throw ApiError.forbidden('You do not have access to delete this progress entry');
        }

        const ownerId = progress.userId;
        await progress.deleteOne();
        await recalculateUserGoalProgress(ownerId);
        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    createProgress,
    getProgress,
    updateProgress,
    deleteProgress
};
