// server/routes/users.routes.js

const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users.controller');
const { protect } = require('../middlewares/auth.middleware');

// @route   GET api/users/me
// @desc    Get current user's profile
// @access  Private
router.get('/me', protect, usersController.getMe);

// @route   GET api/users/top-teachers
// @desc    Get top 10 teachers by rating
// @access  Public
router.get('/top-teachers', usersController.getTopTeachers);

// @route   GET api/users/top-students
// @desc    Get top 10 students by completed courses
// @access  Public
router.get('/top-students', usersController.getTopStudents);

// @route   GET api/users/:userId/enrolled-courses
// @desc    Get all courses a student is enrolled in
// @access  Private
router.get('/:userId/enrolled-courses', protect, usersController.getEnrolledCourses);

// @route   GET api/users/:userId/teacher-courses
// @desc    Get all courses a teacher has created
// @access  Private
router.get('/:userId/teacher-courses', protect, usersController.getTeacherCourses);

module.exports = router;
