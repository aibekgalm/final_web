const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const { connectDatabase } = require('../config/db');
const User = require('../models/user.model');
const Workout = require('../models/workout.model');
const Exercise = require('../models/exercise.model');
const Goal = require('../models/goal.model');
const Progress = require('../models/progress.model');

dotenv.config();

const runSeed = async () => {
    try {
        await connectDatabase();

        await Promise.all([
            User.deleteMany({}),
            Workout.deleteMany({}),
            Exercise.deleteMany({}),
            Goal.deleteMany({}),
            Progress.deleteMany({})
        ]);

        const passwordHash = await bcrypt.hash('Password123', 12);

        const [adminUser, regularUser] = await User.create([
            {
                username: 'admin',
                email: 'admin@fit.local',
                password: passwordHash,
                role: 'admin'
            },
            {
                username: 'johnfit',
                email: 'john@fit.local',
                password: passwordHash,
                role: 'user'
            }
        ]);

        const workouts = await Workout.create([
            {
                userId: regularUser._id,
                type: 'strength',
                duration: 60,
                caloriesBurned: 520,
                date: new Date('2026-01-11T08:00:00.000Z')
            },
            {
                userId: regularUser._id,
                type: 'cardio',
                duration: 40,
                caloriesBurned: 430,
                date: new Date('2026-01-13T08:00:00.000Z')
            }
        ]);

        await Exercise.create([
            {
                workoutId: workouts[0]._id,
                name: 'Bench Press',
                sets: 4,
                reps: 8,
                weight: 80
            },
            {
                workoutId: workouts[0]._id,
                name: 'Squat',
                sets: 4,
                reps: 6,
                weight: 100
            },
            {
                workoutId: workouts[1]._id,
                name: 'Treadmill Run',
                sets: 1,
                reps: 1,
                weight: 0
            }
        ]);

        await Goal.create([
            {
                userId: regularUser._id,
                targetCalories: 2500,
                deadline: new Date('2026-03-01T00:00:00.000Z'),
                progress: 45
            },
            {
                userId: regularUser._id,
                targetWeight: 75,
                deadline: new Date('2026-05-01T00:00:00.000Z'),
                progress: 20
            }
        ]);

        await Progress.create([
            {
                userId: regularUser._id,
                weight: 82,
                bodyFat: 18.5,
                recordedAt: new Date('2026-01-10T07:00:00.000Z')
            },
            {
                userId: regularUser._id,
                weight: 81.2,
                bodyFat: 18.1,
                recordedAt: new Date('2026-01-17T07:00:00.000Z')
            }
        ]);

        console.log('Seed completed');
        console.log('Admin login: admin@fit.local / Password123');
        console.log('User login: john@fit.local / Password123');
    } catch (error) {
        console.error('Seed failed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

runSeed();
