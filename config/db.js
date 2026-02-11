const mongoose = require('mongoose');
const User = require('../models/user.model');
const Workout = require('../models/workout.model');
const Exercise = require('../models/exercise.model');
const Goal = require('../models/goal.model');
const Progress = require('../models/progress.model');

mongoose.set('strictQuery', true);

const connectDatabase = async () => {
    const uri = process.env.MONGO_URI;
    if (!uri) {
        throw new Error('MONGO_URI is not defined');
    }

    await mongoose.connect(uri);
    console.log('MongoDB connected');
};

const ensureRequiredCollections = async () => {
    const requiredModels = [User, Workout, Exercise, Goal, Progress];

    for (const model of requiredModels) {
        try {
            await model.createCollection();
        } catch (error) {
            if (error?.code !== 48 && error?.codeName !== 'NamespaceExists') {
                throw error;
            }
        }
    }
};

module.exports = { connectDatabase, ensureRequiredCollections };
