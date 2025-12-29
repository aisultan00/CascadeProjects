// server/controllers/activities.controller.js

const activitiesService = require('../services/activities.service');

/**
 * Get recent activities for a student
 */
const getStudentActivities = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const studentId = req.user._id;

    const activities = await activitiesService.getRecentStudentActivities(studentId, parseInt(limit));
    res.json(activities);
  } catch (error) {
    console.error('Error fetching student activities:', error);
    res.status(500).json({ message: 'Failed to fetch activities' });
  }
};

/**
 * Get recent activities for a course
 */
const getCourseActivities = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { limit = 20 } = req.query;

    const activities = await activitiesService.getCourseActivities(courseId, parseInt(limit));
    res.json(activities);
  } catch (error) {
    console.error('Error fetching course activities:', error);
    res.status(500).json({ message: 'Failed to fetch activities' });
  }
};

/**
 * Get activity statistics for a course
 */
const getActivityStats = async (req, res) => {
  try {
    const { courseId } = req.params;

    const stats = await activitiesService.getActivityStats(courseId);
    res.json(stats);
  } catch (error) {
    console.error('Error fetching activity stats:', error);
    res.status(500).json({ message: 'Failed to fetch statistics' });
  }
};

module.exports = {
  getStudentActivities,
  getCourseActivities,
  getActivityStats,
};
