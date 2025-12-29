// server/controllers/enrollment.controller.js

const enrollmentService = require('../services/enrollment.service');
const { validationResult } = require('express-validator');

/**
 * Enrolls the current user in a public course.
 */
exports.enrollInPublicCourse = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const { courseId } = req.params;
    const course = await enrollmentService.enrollInPublicCourse(courseId, req.user.id);
    res.status(200).json({ success: true, message: 'Successfully enrolled in course', data: course });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 400;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
};

/**
 * Enrolls the current user in a private course.
 */
exports.requestPrivateCourseEnrollment = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
    }

    try {
        const { courseId } = req.params;
        const { password } = req.body;
        await enrollmentService.requestPrivateCourseEnrollment(courseId, req.user.id, password);
        res.status(200).json({ success: true, message: 'Enrollment code sent to your email' });
    } catch (error) {
        const statusCode = error.message.includes('not found') ? 404 : 400;
        return res.status(statusCode).json({ success: false, message: error.message });
    }
};

/**
 * Confirms private course enrollment with token.
 */
exports.confirmPrivateCourseEnrollment = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
    }

    try {
        const { courseId } = req.params;
        const { token } = req.body;
        const course = await enrollmentService.confirmPrivateCourseEnrollment(courseId, req.user.id, token);
        res.status(200).json({ success: true, message: 'Successfully enrolled in course', data: course });
    } catch (error) {
        const statusCode = error.message.includes('not found') ? 404 : 400;
        return res.status(statusCode).json({ success: false, message: error.message });
    }
};
