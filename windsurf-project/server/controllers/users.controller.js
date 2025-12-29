// server/controllers/users.controller.js

const userService = require('../services/users.service');

/**
 * Gets the profile of the currently logged-in user.
 */
exports.getMe = async (req, res, next) => {
  try {
    const user = await userService.getUserProfile(req.user.id);
    res.status(200).json({ success: true, message: 'Profile fetched successfully', data: user });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets the top-rated teachers.
 */
exports.getTopTeachers = async (req, res, next) => {
  try {
    const teachers = await userService.getTopTeachers();
    res.status(200).json({ success: true, message: 'Top teachers fetched successfully', data: teachers });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets the top students based on completed courses.
 */
exports.getTopStudents = async (req, res, next) => {
  try {
    const students = await userService.getTopStudents();
    res.status(200).json({ success: true, message: 'Top students fetched successfully', data: students });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets all courses a student is enrolled in.
 */
exports.getEnrolledCourses = async (req, res, next) => {
  try {
    const courses = await userService.getEnrolledCourses(req.params.userId);
    res.status(200).json({ success: true, message: 'Enrolled courses fetched successfully', data: courses });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets all courses a teacher has created.
 */
exports.getTeacherCourses = async (req, res, next) => {
  try {
    const courses = await userService.getTeacherCourses(req.params.userId);
    res.status(200).json({ success: true, message: 'Teacher courses fetched successfully', data: courses });
  } catch (error) {
    next(error);
  }
};
