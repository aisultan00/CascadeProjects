// server/controllers/courses.controller.js

const courseService = require('../services/courses.service');
const { validationResult } = require('express-validator');

/**
 * Creates a new course.
 * @route   POST /api/courses
 * @param   {Object} req - Express request object
 * @param   {Object} res - Express response object
 * @param   {Function} next - Express next middleware
 * @returns {Promise<void>}
 */
exports.createCourse = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const course = await courseService.createCourse(req.body, req.user.id);
    res.status(201).json({ success: true, message: 'Course created successfully', data: course });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets all courses with pagination.
 * @route   GET /api/courses
 * @param   {Object} req - Express request object with query parameters
 * @param   {Object} res - Express response object
 * @param   {Function} next - Express next middleware
 * @returns {Promise<void>}
 */
exports.getAllCourses = async (req, res, next) => {
  try {
    const result = await courseService.getAllCourses(req.query);
    res.status(200).json({ success: true, message: 'Courses fetched successfully', data: result });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets a single course by its ID.
 * @route   GET /api/courses/:id
 * @param   {Object} req - Express request object with courseId param
 * @param   {Object} res - Express response object
 * @param   {Function} next - Express next middleware
 * @returns {Promise<void>}
 */
exports.getCourseById = async (req, res, next) => {
  try {
    const course = await courseService.getCourseById(req.params.id);
    res.status(200).json({ success: true, message: 'Course fetched successfully', data: course });
  } catch (error) {
    if (error.message === 'Course not found') {
        return res.status(404).json({ success: false, message: 'Course not found' });
    }
    next(error);
  }
};
