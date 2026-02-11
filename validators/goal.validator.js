const Joi = require('joi');

const createGoalSchema = Joi.object({
    targetWeight: Joi.number().min(1),
    targetCalories: Joi.number().min(1),
    deadline: Joi.date().iso().required(),
    progress: Joi.number().min(0).max(100)
})
    .or('targetWeight', 'targetCalories')
    .messages({
        'object.missing': 'Either targetWeight or targetCalories must be provided'
    });

const updateGoalSchema = Joi.object({
    targetWeight: Joi.number().min(1),
    targetCalories: Joi.number().min(1),
    deadline: Joi.date().iso(),
    progress: Joi.number().min(0).max(100)
})
    .min(1)
    .messages({
        'object.min': 'At least one field is required to update goal'
    });

module.exports = {
    createGoalSchema,
    updateGoalSchema
};
