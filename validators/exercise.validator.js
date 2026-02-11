const Joi = require('joi');

const objectIdPattern = /^[0-9a-fA-F]{24}$/;

const createExerciseSchema = Joi.object({
    workoutId: Joi.string().pattern(objectIdPattern).required(),
    name: Joi.string().trim().min(2).max(120).required(),
    sets: Joi.number().integer().min(1).required(),
    reps: Joi.number().integer().min(1).required(),
    weight: Joi.number().min(0).required()
});

const updateExerciseSchema = Joi.object({
    name: Joi.string().trim().min(2).max(120),
    sets: Joi.number().integer().min(1),
    reps: Joi.number().integer().min(1),
    weight: Joi.number().min(0)
})
    .min(1)
    .messages({
        'object.min': 'At least one field is required to update exercise'
    });

module.exports = {
    createExerciseSchema,
    updateExerciseSchema
};
