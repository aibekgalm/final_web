const Workout = require('../models/workout.model');
const Exercise = require('../models/exercise.model');
const mongoose = require('mongoose');
const ApiError = require('../utils/apiError');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const canAccessWorkout = (user, workout) => (
    user.role === 'admin' || workout.userId.toString() === user.id
);

const addWorkout = async (req, res, next) => {
    const { type, duration, caloriesBurned, date } = req.body;

    try {
        const newWorkout = new Workout({
            userId: req.user.id,
            type,
            duration,
            caloriesBurned,
            date
        });

        await newWorkout.save();

        return res.status(201).json(newWorkout);
    } catch (error) {
        return next(error);
    }
};

const getWorkouts = async (req, res, next) => {
    try {
        const filter = req.user.role === 'admin' && req.query.scope === 'all'
            ? {}
            : { userId: req.user.id };
        const workouts = await Workout.find(filter).sort({ date: -1 });
        return res.json(workouts);
    } catch (error) {
        return next(error);
    }
};

const getWorkoutById = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid workout id');
        }

        const workout = await Workout.findById(req.params.id);
        if (!workout) {
            throw ApiError.notFound('Workout not found');
        }

        if (!canAccessWorkout(req.user, workout)) {
            throw ApiError.forbidden('You do not have access to this workout');
        }

        return res.json(workout);
    } catch (error) {
        return next(error);
    }
};

const updateWorkout = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid workout id');
        }

        const workout = await Workout.findById(req.params.id);
        if (!workout) {
            throw ApiError.notFound('Workout not found');
        }

        if (!canAccessWorkout(req.user, workout)) {
            throw ApiError.forbidden('You do not have access to update this workout');
        }

        const fields = ['type', 'duration', 'caloriesBurned', 'date'];
        fields.forEach((field) => {
            if (req.body[field] !== undefined) {
                workout[field] = req.body[field];
            }
        });

        await workout.save();

        return res.json(workout);
    } catch (error) {
        return next(error);
    }
};

const deleteWorkout = async (req, res, next) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            throw ApiError.badRequest('Invalid workout id');
        }

        const workout = await Workout.findById(req.params.id);
        if (!workout) {
            throw ApiError.notFound('Workout not found');
        }

        if (req.user.role !== 'admin' && workout.userId.toString() !== req.user.id) {
            throw ApiError.forbidden('Users can delete only their own workouts');
        }

        await Exercise.deleteMany({ workoutId: workout._id });
        await workout.deleteOne();

        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    addWorkout,
    getWorkouts,
    getWorkoutById,
    updateWorkout,
    deleteWorkout
};
