// client/src/services/videoProgress.service.js

import api from './api';

/**
 * Record video progress
 */
const recordProgress = async (lessonId, courseId, progressPercentage, totalSecondsWatched) => {
  const response = await api.post('/video-progress', {
    lessonId,
    courseId,
    progressPercentage,
    totalSecondsWatched,
  });
  return response.data.data;
};

/**
 * Get progress for a specific lesson
 */
const getProgress = async (lessonId) => {
  const response = await api.get(`/video-progress/lesson/${lessonId}`);
  return response.data.data;
};

/**
 * Get all progress for a course
 */
const getCourseProgress = async (courseId) => {
  const response = await api.get(`/video-progress/course/${courseId}`);
  return response.data.data;
};

/**
 * Get course completion percentage
 */
const getCourseCompletionPercentage = async (courseId) => {
  const response = await api.get(`/video-progress/course/${courseId}/completion`);
  return response.data.data;
};

/**
 * Get at-risk students in a course (teacher only)
 */
const getAtRiskStudents = async (courseId, threshold = 20) => {
  const response = await api.get(`/video-progress/course/${courseId}/at-risk`, {
    params: { threshold },
  });
  return response.data.data;
};

export default {
  recordProgress,
  getProgress,
  getCourseProgress,
  getCourseCompletionPercentage,
  getAtRiskStudents,
};
