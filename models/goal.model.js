const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    targetWeight: {
        type: Number,
        min: 1
    },
    startWeight: {
        type: Number,
        min: 1
    },
    targetCalories: {
        type: Number,
        min: 1
    },
    deadline: {
        type: Date,
        required: true
    },
    progress: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    }
}, {
    timestamps: true,
    versionKey: false
});

goalSchema.pre('validate', function validateGoalTarget(next) {
    if (this.targetWeight == null && this.targetCalories == null) {
        this.invalidate('targetWeight', 'Either targetWeight or targetCalories is required');
    }
    next();
});

module.exports = mongoose.model('Goal', goalSchema);
