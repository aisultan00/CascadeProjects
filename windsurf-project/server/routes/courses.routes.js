// server/routes/courses.routes.js

const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const coursesController = require('../controllers/courses.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

/**
 * Custom validation for course dates
 */
const validateCourseDates = (value, { req }) => {
  const { registrationStart, registrationDeadline, courseStart, courseEnd } = req.body;
  const start = new Date(registrationStart);
  const deadline = new Date(registrationDeadline);
  const courseStartDate = new Date(courseStart);
  const courseEndDate = new Date(courseEnd);

  if (deadline <= start) {
    throw new Error('Registration deadline must be after registration start');
  }
  if (courseStartDate <= deadline) {
    throw new Error('Course start must be after registration deadline');
  }
  if (courseEndDate <= courseStartDate) {
    throw new Error('Course end must be after course start');
  }
  return true;
};

// @route   POST api/courses
// @desc    Create a new course
// @access  Private (Teacher)
router.post('/', [protect, authorize('teacher', 'admin')], [
    body('title', 'Title is required').trim().notEmpty(),
    body('description', 'Description is required').trim().notEmpty(),
    body('category', 'Category is required').notEmpty(),
    body('registrationStart', 'Registration start date is required').isISO8601().toDate(),
    body('registrationDeadline', 'Registration deadline is required').isISO8601().toDate(),
    body('courseStart', 'Course start date is required').isISO8601().toDate(),
    body('courseEnd', 'Course end date is required').isISO8601().toDate(),
    body('mode', 'Course mode is required').isIn(['public', 'private', 'invite']),
    body('password').if((value, { req }) => req.body.mode === 'private')
      .notEmpty().withMessage('Password is required for private courses')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('registrationStart').custom(validateCourseDates),
], coursesController.createCourse);

// @route   GET api/courses
// @desc    Get all courses
// @access  Public
router.get('/', coursesController.getAllCourses);

// @route   GET api/courses/:id
// @desc    Get a single course by ID
// @access  Public
router.get('/:id', coursesController.getCourseById);

module.exports = router;
