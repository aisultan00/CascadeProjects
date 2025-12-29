// server/routes/videoProgress.routes.js

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const videoProgressController = require('../controllers/videoProgress.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// @route   POST api/video-progress
// @desc    Record video progress for a student
// @access  Private (Student)
router.post('/', [protect, authorize('student')], [
  body('lessonId', 'Lesson ID is required').isMongoId(),
  body('courseId', 'Course ID is required').isMongoId(),
  body('progressPercentage', 'Progress percentage is required').isInt({ min: 0, max: 100 }),
  body('totalSecondsWatched', 'Total seconds watched is required').isInt({ min: 0 }),
], videoProgressController.recordProgress);

// @route   GET api/video-progress/lesson/:lessonId
// @desc    Get progress for a specific lesson
// @access  Private (Student)
router.get('/lesson/:lessonId', protect, videoProgressController.getProgress);

// @route   GET api/video-progress/course/:courseId
// @desc    Get all progress for a student in a course
// @access  Private (Student)
router.get('/course/:courseId', protect, videoProgressController.getCourseProgress);

// @route   GET api/video-progress/course/:courseId/completion
// @desc    Get overall completion percentage for a course
// @access  Private (Student)
router.get('/course/:courseId/completion', protect, videoProgressController.getCourseCompletionPercentage);

// @route   GET api/video-progress/course/:courseId/at-risk
// @desc    Get at-risk students for a course (teacher only)
// @access  Private (Teacher, Admin)
router.get('/course/:courseId/at-risk', [protect, authorize('teacher', 'admin')], videoProgressController.getAtRiskStudents);

module.exports = router;
