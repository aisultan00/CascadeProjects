// server/controllers/reviews.controller.js

const reviewService = require('../services/reviews.service');
const { validationResult } = require('express-validator');

/**
 * Creates a new review for a course.
 */
exports.createReview = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const { courseId } = req.params;
    const review = await reviewService.createReview(req.body, req.user.id, courseId);
    res.status(201).json({ success: true, message: 'Review created successfully', data: review });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'You have already reviewed this course.' });
    }
    if (error.message === 'You must be enrolled in the course to leave a review.') {
        return res.status(403).json({ success: false, message: error.message });
    }
    next(error);
  }
};

/**
 * Gets all reviews for a specific course.
 */
exports.getReviewsForCourse = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const reviews = await reviewService.getReviewsForCourse(courseId);
    res.status(200).json({ success: true, message: 'Reviews fetched successfully', data: reviews });
  } catch (error) {
    next(error);
  }
};
