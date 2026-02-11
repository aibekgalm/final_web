const express = require('express');
const router = express.Router();
const workoutController = require('../controllers/workout.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const {
    createWorkoutSchema,
    updateWorkoutSchema
} = require('../validators/workout.validator');

router.use(authMiddleware);

router.post('/', validate(createWorkoutSchema), workoutController.addWorkout);
router.get('/', workoutController.getWorkouts);
router.get('/:id', workoutController.getWorkoutById);
router.put('/:id', validate(updateWorkoutSchema), workoutController.updateWorkout);
router.delete('/:id', workoutController.deleteWorkout);

module.exports = router;
