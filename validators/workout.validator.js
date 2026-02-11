const Joi = require('joi');

const workoutTypes = [
    'cardio',
    'strength',
    'hiit',
    'mobility',
    'crossfit',
    'yoga',
    'other'
];

const createWorkoutSchema = Joi.object({
    type: Joi.string().valid(...workoutTypes).required(),
    duration: Joi.number().integer().min(1).required(),
    caloriesBurned: Joi.number().min(0).required(),
    date: Joi.date().iso()
});

const updateWorkoutSchema = Joi.object({
    type: Joi.string().valid(...workoutTypes),
    duration: Joi.number().integer().min(1),
    caloriesBurned: Joi.number().min(0),
    date: Joi.date().iso()
})
    .min(1)
    .messages({
        'object.min': 'At least one field is required to update workout'
    });

module.exports = {
    createWorkoutSchema,
    updateWorkoutSchema
};
