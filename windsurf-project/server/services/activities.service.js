// server/services/activities.service.js

const Activity = require('../models/Activity');

/**
 * Log a student activity
 */
const logActivity = async (studentId, courseId, action, metadata = {}) => {
  try {
    const activity = await Activity.create({
      student: studentId,
      course: courseId,
      action,
      metadata,
    });
    return activity;
  } catch (error) {
    console.error('Failed to log activity:', error);
    // Don't throw - logging should not break the main flow
  }
};

/**
 * Get recent activities for a course
 */
const getCourseActivities = async (courseId, limit = 20) => {
  try {
    const activities = await Activity.find({ course: courseId })
      .populate('student', 'name email avatar')
      .sort({ createdAt: -1 })
      .limit(limit);
    return activities;
  } catch (error) {
    console.error('Failed to get course activities:', error);
    return [];
  }
};

/**
 * Get recent activities for a student in a course
 */
const getStudentCourseActivities = async (studentId, courseId, limit = 20) => {
  try {
    const activities = await Activity.find({ student: studentId, course: courseId })
      .sort({ createdAt: -1 })
      .limit(limit);
    return activities;
  } catch (error) {
    console.error('Failed to get student activities:', error);
    return [];
  }
};

/**
 * Get student's recent activities across all courses
 */
const getRecentStudentActivities = async (studentId, limit = 10) => {
  try {
    const activities = await Activity.find({ student: studentId })
      .populate('course', 'title')
      .sort({ createdAt: -1 })
      .limit(limit);
    return activities;
  } catch (error) {
    console.error('Failed to get recent student activities:', error);
    return [];
  }
};

/**
 * Get activity statistics
 */
const getActivityStats = async (courseId) => {
  try {
    const stats = await Activity.aggregate([
      { $match: { course: courseId } },
      {
        $group: {
          _id: '$action',
          count: { $sum: 1 },
        },
      },
    ]);
    return stats;
  } catch (error) {
    console.error('Failed to get activity stats:', error);
    return [];
  }
};

module.exports = {
  logActivity,
  getCourseActivities,
  getStudentCourseActivities,
  getRecentStudentActivities,
  getActivityStats,
};
