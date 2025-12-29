// server/routes/statistics.routes.js

const express = require('express');
const router = express.Router();
const statisticsController = require('../controllers/statistics.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// @route   GET api/statistics/teacher
// @desc    Get teacher statistics
// @access  Private (Teacher, Admin)
router.get('/teacher', [protect, authorize('teacher', 'admin')], statisticsController.getTeacherStats);

// @route   GET api/statistics/student
// @desc    Get student statistics
// @access  Private (Student)
router.get('/student', [protect, authorize('student')], statisticsController.getStudentStats);

// @route   GET api/statistics/platform
// @desc    Get platform-wide statistics
// @access  Private (Admin)
router.get('/platform', [protect, authorize('admin')], statisticsController.getPlatformStats);

// @route   GET api/statistics/course/:courseId
// @desc    Get course statistics
// @access  Private (Teacher of the course, Admin)
router.get('/course/:courseId', protect, statisticsController.getCourseStats);

module.exports = router;
