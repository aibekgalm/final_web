const mongoose = require('mongoose');
const Goal = require('../models/goal.model');
const Progress = require('../models/progress.model');
const ApiError = require('../utils/apiError');
const { recalculateUserGoalProgress } = require('../utils/goalProgress');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const canAccessGoal = (user, goal) => (
    user.role === 'admin' || goal.userId.toString() === user.id
);

const createGoal = async (req, res, next) => {
    try {
        const payload = {
            ...req.body,
            userId: req.user.id
        };

        if (payload.targetWeight != null) {
            const latestProgress = await Progress.findOne({ userId: req.user.id })
                .sort({ recordedAt: -1, _id: -1 });
            if (latestProgress) {
                payload.startWeight = latestProgress.weight;
            }
        }

        const goal = await Goal.create(payload);
        await recalculateUserGoalProgress(req.user.id);
        return res.status(201).json(goal);
    } catch (error) {
        return next(error);
    }
};

const getGoals = async (req, res, next) => {
    try {
        const filter = req.user.role === 'admin' && req.query.scope === 'all'
            ? {}
            : { userId: req.user.id };

        if (req.user.role !== 'admin' || req.query.scope !== 'all') {
            const goals = await recalculateUserGoalProgress(req.user.id);
            return res.json(goals);
        }

        const goals = await Goal.find(filter).sort({ deadline: 1 });
        return res.json(goals);
    } catch (error) {
        return next(error);
    }
};

const updateGoal = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid goal id');
        }

        const goal = await Goal.findById(req.params.id);
        if (!goal) {
            throw ApiError.notFound('Goal not found');
        }

        if (!canAccessGoal(req.user, goal)) {
            throw ApiError.forbidden('You do not have access to update this goal');
        }

        Object.assign(goal, req.body);
        await goal.save();
        await recalculateUserGoalProgress(goal.userId);

        return res.json(goal);
    } catch (error) {
        return next(error);
    }
};

const deleteGoal = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid goal id');
        }

        const goal = await Goal.findById(req.params.id);
        if (!goal) {
            throw ApiError.notFound('Goal not found');
        }

        if (!canAccessGoal(req.user, goal)) {
            throw ApiError.forbidden('You do not have access to delete this goal');
        }

        await goal.deleteOne();
        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    createGoal,
    getGoals,
    updateGoal,
    deleteGoal
};
