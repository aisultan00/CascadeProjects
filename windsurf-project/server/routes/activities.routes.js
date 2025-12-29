// server/routes/activities.routes.js

const express = require('express');
const router = express.Router();
const activitiesController = require('../controllers/activities.controller');
const { protect } = require('../middlewares/auth.middleware');

// Get recent activities for the authenticated student
router.get('/my-activities', protect, activitiesController.getStudentActivities);

// Get activities for a specific course
router.get('/course/:courseId', activitiesController.getCourseActivities);

// Get activity statistics for a course
router.get('/course/:courseId/stats', activitiesController.getActivityStats);

module.exports = router;
