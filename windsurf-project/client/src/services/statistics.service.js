// client/src/services/statistics.service.js

import api from './api';

/**
 * Get teacher statistics from the API
 */
const getTeacherStats = async () => {
  const response = await api.get('/statistics/teacher');
  return response.data.data;
};

/**
 * Get student statistics from the API
 */
const getStudentStats = async () => {
  const response = await api.get('/statistics/student');
  return response.data.data;
};

/**
 * Get platform statistics (admin only)
 */
const getPlatformStats = async () => {
  const response = await api.get('/statistics/platform');
  return response.data.data;
};

/**
 * Get course-specific statistics
 */
const getCourseStats = async (courseId) => {
  const response = await api.get(`/statistics/course/${courseId}`);
  return response.data.data;
};

export default {
  getTeacherStats,
  getStudentStats,
  getPlatformStats,
  getCourseStats,
};
