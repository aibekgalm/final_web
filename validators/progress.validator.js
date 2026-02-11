const Joi = require('joi');

const createProgressSchema = Joi.object({
    weight: Joi.number().min(1).required(),
    bodyFat: Joi.number().min(0).max(100),
    recordedAt: Joi.date().iso()
});

const updateProgressSchema = Joi.object({
    weight: Joi.number().min(1),
    bodyFat: Joi.number().min(0).max(100),
    recordedAt: Joi.date().iso()
})
    .min(1)
    .messages({
        'object.min': 'At least one field is required to update progress'
    });

module.exports = {
    createProgressSchema,
    updateProgressSchema
};
