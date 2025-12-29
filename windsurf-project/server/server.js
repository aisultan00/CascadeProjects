// server/server.js

// Import required modules
const express = require('express');
const http = require('http');
const cors = require('cors');
const path = require('path');
const cron = require('node-cron');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const { courseTransitionJob } = require('./jobs/courseTransition.job');
const { cleanupMagicLinksJob } = require('./jobs/cleanupMagicLinks.job');
const { studentProgressJob } = require('./jobs/studentProgress.job');
const { courseLifecycleJob } = require('./jobs/courseLifecycle.job');
const setupChat = require('./chat');
const errorMiddleware = require('./middlewares/error.middleware');
const { sanitizeInput } = require('./middlewares/validation.middleware');
const env = require('./config/env');
const { RATE_LIMIT } = require('./utils/constants');

// Load environment variables
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Connect to database
connectDB();

// Security Middlewares
app.use(helmet());
const corsOptions = {
  origin: env.CORS_ORIGIN,
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// Rate limiting
const limiter = rateLimit({
  windowMs: RATE_LIMIT.WINDOW_MS,
  max: RATE_LIMIT.GENERAL_MAX_ATTEMPTS,
  message: 'Too many requests, please try again later',
});

app.use('/api/', limiter);

// Body parsing middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Input sanitization
app.use(sanitizeInput);

// Serve static files from the 'uploads' directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/users', require('./routes/users.routes'));
app.use('/api/courses', require('./routes/courses.routes'));
app.use('/api/lessons', require('./routes/lessons.routes'));
app.use('/api/tasks', require('./routes/tasks.routes'));
app.use('/api/reviews', require('./routes/reviews.routes'));
app.use('/api/categories', require('./routes/categories.routes'));
app.use('/api/links', require('./routes/links.routes'));
app.use('/api/modules', require('./routes/modules.routes'));
app.use('/api/courses/:courseId/modules', require('./routes/modules.routes'));
app.use('/api/courses/:courseId/reviews', require('./routes/reviews.routes'));
app.use('/api/courses/:courseId/enroll', require('./routes/enrollment.routes'));
app.use('/api/tests', require('./routes/tests.routes'));
app.use('/api/invites', require('./routes/invites.routes'));
app.use('/api/oral-responses', require('./routes/oral-responses.routes'));
app.use('/api/import', require('./routes/import.routes'));
app.use('/api/video-progress', require('./routes/videoProgress.routes'));
app.use('/api/statistics', require('./routes/statistics.routes'));
app.use('/api/activities', require('./routes/activities.routes'));

// Centralized Error Handler
app.use(errorMiddleware);

// Cron Jobs
// Run every day at midnight to check for course status transitions
cron.schedule('0 0 * * *', courseTransitionJob);

// Run every hour to clean up expired magic links
cron.schedule('0 * * * *', cleanupMagicLinksJob);

// Run every day at 1am to check student progress
cron.schedule('0 1 * * *', studentProgressJob);

// Run every day at 2am to manage course lifecycle
cron.schedule('0 2 * * *', courseLifecycleJob);

// Define the port
const PORT = process.env.PORT || 5000;

// Start the server
setupChat(server);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
