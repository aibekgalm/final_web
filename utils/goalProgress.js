const Goal = require('../models/goal.model');
const Progress = require('../models/progress.model');

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const calculateDirectionalProgress = (startWeight, currentWeight, targetWeight) => {
    if (startWeight === targetWeight) {
        return currentWeight === targetWeight ? 100 : 0;
    }

    const goingDown = startWeight > targetWeight;
    const totalDelta = Math.abs(startWeight - targetWeight);
    const achievedDelta = goingDown
        ? startWeight - currentWeight
        : currentWeight - startWeight;

    if (totalDelta <= 0) {
        return 0;
    }

    return clamp((achievedDelta / totalDelta) * 100, 0, 100);
};

const calculateDistanceProgress = (currentWeight, targetWeight) => {
    if (!targetWeight || targetWeight <= 0) {
        return 0;
    }

    // Fallback if no usable baseline exists yet.
    const percent = 100 - (Math.abs(currentWeight - targetWeight) / targetWeight) * 100;
    return clamp(percent, 0, 100);
};

const roundProgress = (value) => Math.round(value * 10) / 10;

const recalculateUserGoalProgress = async (userId) => {
    const [goals, entries] = await Promise.all([
        Goal.find({ userId }),
        Progress.find({ userId }).sort({ recordedAt: 1, _id: 1 })
    ]);

    if (!goals.length) {
        return [];
    }

    const latestEntry = entries.length ? entries[entries.length - 1] : null;
    const fallbackStartWeight = entries.length ? entries[0].weight : null;

    const operations = [];

    goals.forEach((goal) => {
        if (goal.targetWeight == null) {
            return;
        }

        let nextProgress = 0;

        if (latestEntry) {
            const currentWeight = latestEntry.weight;

            if (goal.startWeight != null) {
                nextProgress = calculateDirectionalProgress(
                    goal.startWeight,
                    currentWeight,
                    goal.targetWeight
                );
            } else if (entries.length >= 2 && fallbackStartWeight != null) {
                nextProgress = calculateDirectionalProgress(
                    fallbackStartWeight,
                    currentWeight,
                    goal.targetWeight
                );
            } else {
                nextProgress = calculateDistanceProgress(currentWeight, goal.targetWeight);
            }
        }

        nextProgress = roundProgress(nextProgress);

        if (goal.progress !== nextProgress) {
            goal.progress = nextProgress;
            operations.push(goal.save());
        }
    });

    if (operations.length) {
        await Promise.all(operations);
    }

    return Goal.find({ userId }).sort({ deadline: 1 });
};

module.exports = {
    recalculateUserGoalProgress
};
