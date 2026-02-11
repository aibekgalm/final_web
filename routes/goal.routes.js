const express = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const {
    createGoal,
    getGoals,
    updateGoal,
    deleteGoal
} = require('../controllers/goal.controller');
const { createGoalSchema, updateGoalSchema } = require('../validators/goal.validator');

const router = express.Router();

router.use(authMiddleware);

router.post('/', validate(createGoalSchema), createGoal);
router.get('/', getGoals);
router.put('/:id', validate(updateGoalSchema), updateGoal);
router.delete('/:id', deleteGoal);

module.exports = router;
