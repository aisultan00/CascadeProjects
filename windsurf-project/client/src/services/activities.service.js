// client/src/services/activities.service.js

import api from './api';

const getStudentActivities = async (limit = 20) => {
  try {
    const response = await api.get('/activities/my-activities', { params: { limit } });
    // Backend returns { success, message, data: activities }
    return response.data.data || response.data || [];
  } catch (error) {
    console.error('Failed to fetch student activities:', error);
    return [];
  }
};

const getCourseActivities = async (courseId, limit = 20) => {
  try {
    const response = await api.get(`/activities/course/${courseId}`, { params: { limit } });
    return response.data.data || response.data || [];
  } catch (error) {
    console.error('Failed to fetch course activities:', error);
    return [];
  }
};

const getRecentSubmissions = async (limit = 10) => {
  try {
    // This can be fetched from test submissions or statistics
    const response = await api.get('/statistics/my-stats');
    // Extract from statistics response
    const stats = response.data?.data || response.data || {};
    return stats.recentSubmissions || [];
  } catch (error) {
    console.error('Failed to fetch recent submissions:', error);
    return [];
  }
};

export default {
  getStudentActivities,
  getCourseActivities,
  getRecentSubmissions,
};
