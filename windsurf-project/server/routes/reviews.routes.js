// server/routes/reviews.routes.js

const express = require('express');
// Merge params to access courseId from the parent router (courses)
const router = express.Router({ mergeParams: true });
const { body } = require('express-validator');
const reviewsController = require('../controllers/reviews.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// The following routes are nested under /api/courses/:courseId/reviews

// @route   POST /api/courses/:courseId/reviews
// @desc    Create a new review for a course
// @access  Private (Student)
router.post('/', [protect, authorize('student')], [
    body('rating', 'Rating is required and must be between 1 and 5').isInt({ min: 1, max: 5 }),
    body('text', 'Text is optional').optional().isString(),
], reviewsController.createReview);

// @route   GET /api/courses/:courseId/reviews
// @desc    Get all reviews for a course
// @access  Public
router.get('/', reviewsController.getReviewsForCourse);

module.exports = router;
