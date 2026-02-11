const Joi = require('joi');

const updateProfileSchema = Joi.object({
    username: Joi.string().trim().min(3).max(30),
    email: Joi.string().trim().email(),
    currentPassword: Joi.string().min(6),
    newPassword: Joi.string().min(6).max(128)
})
    .or('username', 'email', 'newPassword')
    .messages({
        'object.missing': 'At least one field must be provided for update'
    });

module.exports = {
    updateProfileSchema
};
