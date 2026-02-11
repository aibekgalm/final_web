const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const {
    createExercise,
    getExercises,
    getExerciseById,
    updateExercise,
    deleteExercise
} = require('../controllers/exercise.controller');
const {
    createExerciseSchema,
    updateExerciseSchema
} = require('../validators/exercise.validator');

const router = express.Router();

router.use(authMiddleware);

router.post('/', validate(createExerciseSchema), createExercise);
router.get('/', getExercises);
router.get('/:id', getExerciseById);
router.put('/:id', validate(updateExerciseSchema), updateExercise);
router.delete('/:id', deleteExercise);

module.exports = router;
