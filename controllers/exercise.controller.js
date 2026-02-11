const mongoose = require('mongoose');
const Exercise = require('../models/exercise.model');
const Workout = require('../models/workout.model');
const ApiError = require('../utils/apiError');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const canAccessWorkout = (user, workout) => (
    user.role === 'admin' || workout.userId.toString() === user.id
);

const getWorkoutForAccess = async (workoutId, user) => {
    if (!isValidObjectId(workoutId)) {
        throw ApiError.badRequest('Invalid workout id');
    }

    const workout = await Workout.findById(workoutId);
    if (!workout) {
        throw ApiError.notFound('Workout not found');
    }

    if (!canAccessWorkout(user, workout)) {
        throw ApiError.forbidden('You do not have access to this workout');
    }

    return workout;
};

const createExercise = async (req, res, next) => {
    try {
        await getWorkoutForAccess(req.body.workoutId, req.user);
        const exercise = await Exercise.create(req.body);
        return res.status(201).json(exercise);
    } catch (error) {
        return next(error);
    }
};

const getExercises = async (req, res, next) => {
    try {
        if (req.query.workoutId && !isValidObjectId(req.query.workoutId)) {
            throw ApiError.badRequest('Invalid workout id');
        }

        let workoutIds;

        if (req.user.role === 'admin' && req.query.scope === 'all') {
            if (req.query.workoutId) {
                workoutIds = [req.query.workoutId];
            } else {
                const workouts = await Workout.find({}, { _id: 1 });
                workoutIds = workouts.map((item) => item._id);
            }
        } else if (req.query.workoutId) {
            await getWorkoutForAccess(req.query.workoutId, req.user);
            workoutIds = [req.query.workoutId];
        } else {
            const workouts = await Workout.find({ userId: req.user.id }, { _id: 1 });
            workoutIds = workouts.map((item) => item._id);
        }

        const exercises = await Exercise.find({
            workoutId: { $in: workoutIds }
        }).sort({ createdAt: -1 });

        return res.json(exercises);
    } catch (error) {
        return next(error);
    }
};

const getExerciseById = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid exercise id');
        }

        const exercise = await Exercise.findById(req.params.id);
        if (!exercise) {
            throw ApiError.notFound('Exercise not found');
        }

        await getWorkoutForAccess(exercise.workoutId, req.user);

        return res.json(exercise);
    } catch (error) {
        return next(error);
    }
};

const updateExercise = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid exercise id');
        }

        const exercise = await Exercise.findById(req.params.id);
        if (!exercise) {
            throw ApiError.notFound('Exercise not found');
        }

        await getWorkoutForAccess(exercise.workoutId, req.user);

        Object.assign(exercise, req.body);
        await exercise.save();

        return res.json(exercise);
    } catch (error) {
        return next(error);
    }
};

const deleteExercise = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid exercise id');
        }

        const exercise = await Exercise.findById(req.params.id);
        if (!exercise) {
            throw ApiError.notFound('Exercise not found');
        }

        await getWorkoutForAccess(exercise.workoutId, req.user);

        await exercise.deleteOne();
        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    createExercise,
    getExercises,
    getExerciseById,
    updateExercise,
    deleteExercise
};
