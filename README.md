# Fitness Tracker

Full-stack backend project built with Node.js, Express.js, and MongoDB for managing users, workouts, goals, and body progress.

## Features

- JWT authentication with protected routes
- Password hashing using `bcrypt`
- Role-based access control (`user` / `admin`)
- Joi request validation
- Global error handling middleware
- MongoDB + Mongoose models with 5 required collections:
  - `User`
  - `Workout`
  - `Exercise`
  - `Goal`
  - `Progress`
- Responsive Bootstrap frontend pages:
  - `login.html`
  - `register.html`
  - `dashboard.html`
  - `workouts.html`
  - `exercises.html`
  - `goals-progress.html`
  - `profile.html`
- Seed script with sample data

## Project Structure

```text
fitness_tracker_full_project/
  config/
    db.js
  controllers/
    auth.controller.js
    exercise.controller.js
    goal.controller.js
    progress.controller.js
    user.controller.js
    workout.controller.js
  middleware/
    auth.middleware.js
    error.middleware.js
    not-found.middleware.js
    validate.middleware.js
  models/
    exercise.model.js
    goal.model.js
    progress.model.js
    user.model.js
    workout.model.js
  public/
    assets/
      styles.css
    dashboard.html
    exercises.html
    goals-progress.html
    index.html
    login-register.html
    login.html
    profile.html
    register.html
    workouts.html
  routes/
    auth.routes.js
    exercise.routes.js
    goal.routes.js
    progress.routes.js
    user.routes.js
    workout.routes.js
  seed/
    seed.js
  utils/
    apiError.js
  validators/
    auth.validator.js
    exercise.validator.js
    goal.validator.js
    progress.validator.js
    user.validator.js
    workout.validator.js
  .env
  .env.example
  app.js
  package.json
  server.js
```

## Setup and Run Locally

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example`:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/fitness_tracker
JWT_SECRET=change_this_to_a_secure_secret
```

3. (Optional) Seed sample data:

```bash
npm run seed
```

4. Start the server:

```bash
npm run dev
```

or

```bash
npm start
```

Backend base URL: `http://localhost:3000`  
Frontend pages are served from `public/`.

Note: `login-register.html` is kept as a compatibility redirect to `login.html`.

## API Documentation

### Auth (public)

- `POST /register` (alias: `POST /api/auth/register`)  
  Create user (`username`, `email`, `password`) with hashed password.
- `POST /login` (alias: `POST /api/auth/login`)  
  Login and receive JWT.

### Users (private)

- `GET /users/profile` (alias: `GET /api/users/profile`)
- `PUT /users/profile` (alias: `PUT /api/users/profile`)

### Workouts (private)

- `POST /workouts` (alias: `POST /api/workouts`)
- `GET /workouts` (alias: `GET /api/workouts`)
- `GET /workouts/:id` (alias: `GET /api/workouts/:id`)
- `PUT /workouts/:id` (alias: `PUT /api/workouts/:id`)
- `DELETE /workouts/:id` (alias: `DELETE /api/workouts/:id`)

RBAC rule:

- `admin` can delete any workout
- `user` can delete only own workouts

### Exercises (private)

- `POST /api/exercises`
- `GET /api/exercises`
- `GET /api/exercises/:id`
- `PUT /api/exercises/:id`
- `DELETE /api/exercises/:id`

Use `workoutId` in `POST /api/exercises` to attach exercise to a workout.

### Goals (private)

- `POST /api/goals`
- `GET /api/goals`
- `PUT /api/goals/:id`
- `DELETE /api/goals/:id`

### Progress (private)

- `POST /api/progress`
- `GET /api/progress`
- `PUT /api/progress/:id`
- `DELETE /api/progress/:id`

## HTTP Status Codes

- `400` Bad request
- `401` Unauthorized (missing/invalid token or credentials)
- `403` Forbidden (access denied by role/ownership)
- `404` Not found
- `500` Server error

## Sample Seed Credentials

After `npm run seed`:

- Admin: `admin@fit.local` / `Password123`
- User: `john@fit.local` / `Password123`

## Deployment Notes

- Use secure `JWT_SECRET`
- Use managed MongoDB URI in production
- Set `NODE_ENV=production`
- Add reverse proxy (Nginx) and process manager (PM2) if needed
