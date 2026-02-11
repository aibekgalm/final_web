const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const {
    createProgress,
    getProgress,
    updateProgress,
    deleteProgress
} = require('../controllers/progress.controller');
const { createProgressSchema, updateProgressSchema } = require('../validators/progress.validator');

const router = express.Router();

router.use(authMiddleware);

router.post('/', validate(createProgressSchema), createProgress);
router.get('/', getProgress);
router.put('/:id', validate(updateProgressSchema), updateProgress);
router.delete('/:id', deleteProgress);

module.exports = router;
