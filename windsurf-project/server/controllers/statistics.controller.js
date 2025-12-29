// server/controllers/statistics.controller.js

const statisticsService = require('../services/statistics.service');

/**
 * Gets teacher statistics
 */
exports.getTeacherStats = async (req, res, next) => {
  try {
    const stats = await statisticsService.getTeacherStats(req.user.id);
    res.status(200).json({
      success: true,
      message: 'Teacher statistics retrieved',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets student statistics
 */
exports.getStudentStats = async (req, res, next) => {
  try {
    const stats = await statisticsService.getStudentStats(req.user.id);
    res.status(200).json({
      success: true,
      message: 'Student statistics retrieved',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets platform statistics (admin only)
 */
exports.getPlatformStats = async (req, res, next) => {
  try {
    const stats = await statisticsService.getPlatformStats();
    res.status(200).json({
      success: true,
      message: 'Platform statistics retrieved',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets course statistics
 */
exports.getCourseStats = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const stats = await statisticsService.getCourseStats(courseId);
    res.status(200).json({
      success: true,
      message: 'Course statistics retrieved',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};
