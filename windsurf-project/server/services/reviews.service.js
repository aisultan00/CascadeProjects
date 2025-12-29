// server/services/reviews.service.js

const Review = require('../models/Review');
const Course = require('../models/Course');

/**
 * Creates a new review for a course.
 * @param {object} reviewData - The data for the review.
 * @param {string} studentId - The ID of the student leaving the review.
 * @param {string} courseId - The ID of the course being reviewed.
 * @returns {Promise<object>} The new review.
 */
exports.createReview = async (reviewData, studentId, courseId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    throw new Error('Course not found');
  }

  // Check if student is enrolled
  const isEnrolled = course.students.some(s => s.student.toString() === studentId);
  if (!isEnrolled) {
    throw new Error('You must be enrolled in the course to leave a review.');
  }

  const review = new Review({ ...reviewData, student: studentId, course: courseId });
  await review.save();
  return review;
};

/**
 * Gets all reviews for a specific course.
 * @param {string} courseId - The ID of the course.
 * @returns {Promise<Array>} A list of reviews.
 */
exports.getReviewsForCourse = async (courseId) => {
  return Review.find({ course: courseId }).populate('student', 'name avatar');
};
