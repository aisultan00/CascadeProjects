// server/routes/enrollment.routes.js

const express = require('express');
const router = express.Router({ mergeParams: true });
const { body } = require('express-validator');
const enrollmentController = require('../controllers/enrollment.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// The following routes are nested under /api/courses/:courseId/enroll

// @route   POST /api/courses/:courseId/enroll/public
// @desc    Enroll in a public course
// @access  Private (Student)
router.post('/public', [protect, authorize('student')], enrollmentController.enrollInPublicCourse);

// @route   POST /api/courses/:courseId/enroll/private
// @desc    Enroll in a private course
// @access  Private (Student)
router.post('/private/request', [protect, authorize('student')], [
    body('password', 'Password is required').not().isEmpty(),
], enrollmentController.requestPrivateCourseEnrollment);

// @route   POST /api/courses/:courseId/enroll/private/confirm
// @desc    Confirm enrollment in a private course with a one-time code
// @access  Private (Student)
router.post('/private/confirm', [protect, authorize('student')], [
    body('token', 'Enrollment code is required').not().isEmpty(),
], enrollmentController.confirmPrivateCourseEnrollment);

module.exports = router;
